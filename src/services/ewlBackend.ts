import { type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  type DocumentData,
  type Unsubscribe,
} from 'firebase/firestore';
import { jsPDF } from 'jspdf';
import {
  auth,
  db,
  handleFirestoreError,
  logFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from '../firebase';

export interface AuthSnapshot {
  ready: boolean;
  user: User | null;
  uid: string | null;
  email: string;
  displayName: string;
  photoURL: string;
  emailVerified: boolean;
  isAdmin: boolean;
}

const VALID_KINDS = new Set([
  'sme',
  'distributor',
  'collector',
  'repairer',
  'recycler',
  'ngo',
  'individual',
]);

const VALID_MSG_KINDS = new Set(['', 'offer', 'pickup', 'photo', 'contact', 'resp']);

const VALID_MIME = new Set(['image/jpeg', 'image/webp', 'image/png']);

const mediaCache = new Map<string, string>();
const mediaInFlight = new Map<string, Promise<string | null>>();

function toMillis(val: unknown): number {
  if (typeof val === 'number') return val;
  if (val instanceof Timestamp) return val.toMillis();
  if (val && typeof (val as { toMillis?: () => number }).toMillis === 'function') {
    return (val as { toMillis: () => number }).toMillis();
  }
  return 0;
}

function normalizeDocTimestamps(data: DocumentData | undefined): Record<string, unknown> {
  if (!data) return {};
  const copy: Record<string, unknown> = { ...data };
  if ('createdAt' in copy && copy.createdAt) {
    copy.createdAt = toMillis(copy.createdAt);
  }
  if ('updatedAt' in copy && copy.updatedAt) {
    copy.updatedAt = toMillis(copy.updatedAt);
  }
  return copy;
}

function clampString(val: unknown, max: number): string {
  return String(val ?? '').trim().slice(0, max);
}

function sanitizeHttpUrl(val: unknown, max: number): string {
  const s = clampString(val, max);
  if (!s) return '';
  return /^https?:\/\/[^\s"<>]+$/i.test(s) ? s : '';
}

function clampStringList(val: unknown, max: number): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .filter((x): x is string => typeof x === 'string' && x.length > 0)
    .slice(0, max);
}

function clampMapList(val: unknown, max: number): Record<string, unknown>[] {
  if (!Array.isArray(val)) return [];
  return val
    .filter((x): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x))
    .slice(0, max);
}

function sanitizeMap(val: unknown, maxKeys: number): Record<string, number> {
  const out: Record<string, number> = {};
  if (!val || typeof val !== 'object' || Array.isArray(val)) return out;
  const entries = Object.entries(val as Record<string, unknown>)
    .filter(([, v]) => typeof v === 'number' && Number.isFinite(v))
    .sort((a, b) => (b[1] as number) - (a[1] as number))
    .slice(0, maxKeys);
  for (const [k, v] of entries) {
    out[k] = v as number;
  }
  return out;
}

function randomId(): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += chars[bytes[i] % chars.length];
  }
  return out;
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(blob);
  });
}

function parsePath(rawPath: string): { col: string; id: string } {
  const clean = rawPath.replace(/^\/+/, '');
  if (clean.startsWith('data/users/') && clean.endsWith('/prefs')) {
    const parts = clean.split('/');
    return { col: 'prefs', id: parts[2] };
  }
  const [col, id] = clean.split('/');
  return { col, id };
}

function shapePayloadForCollection(
  col: string,
  id: string,
  raw: Record<string, unknown>,
  existingCreatedAt: unknown,
  currentUid: string,
): Record<string, unknown> {
  const createdAt = existingCreatedAt ?? serverTimestamp();
  const updatedAt = serverTimestamp();

  switch (col) {
    case 'profiles': {
      const kind = VALID_KINDS.has(String(raw.kind)) ? String(raw.kind) : 'sme';
      return {
        ownerId: id,
        visibility: 'public',
        name: clampString(raw.name, 80),
        kind,
        country: clampString(raw.country, 60),
        city: clampString(raw.city, 80),
        web: sanitizeHttpUrl(raw.web, 300),
        about: clampString(raw.about, 1000),
        createdAt,
        updatedAt,
      };
    }
    case 'listings':
      return {
        ownerId: id,
        visibility: 'public',
        items: clampMapList(raw.items, 100),
        deals: clampMapList(raw.deals, 200),
        createdAt,
        updatedAt,
      };
    case 'events':
      return {
        ownerId: id,
        visibility: 'public',
        items: clampMapList(raw.items, 50),
        going: clampStringList(raw.going, 300),
        createdAt,
        updatedAt,
      };
    case 'posts':
      return {
        ownerId: id,
        visibility: 'public',
        items: clampMapList(raw.items, 100),
        liked: clampStringList(raw.liked, 500),
        createdAt,
        updatedAt,
      };
    case 'reviews':
      return {
        ownerId: id,
        visibility: 'public',
        items: clampMapList(raw.items, 200),
        confirms: clampStringList(raw.confirms, 500),
        createdAt,
        updatedAt,
      };
    case 'forum':
      return {
        ownerId: id,
        visibility: 'public',
        items: clampMapList(raw.items, 100),
        replies: clampMapList(raw.replies, 300),
        liked: clampStringList(raw.liked, 500),
        createdAt,
        updatedAt,
      };
    case 'prefs':
      return {
        ownerId: id,
        saved: clampStringList(raw.saved, 500),
        lastRead: sanitizeMap(raw.lastRead, 500),
        lastSeen: typeof raw.lastSeen === 'number' && Number.isFinite(raw.lastSeen) ? raw.lastSeen : 0,
        searches: clampMapList(raw.searches, 50),
        blocked: clampStringList(raw.blocked, 200),
        read: clampStringList(raw.read, 100),
        res: clampStringList(raw.res, 200),
        follow: clampStringList(raw.follow, 200),
        archived: clampStringList(raw.archived, 300),
        fseen: sanitizeMap(raw.fseen, 300),
        quizBest:
          typeof raw.quizBest === 'number' && Number.isFinite(raw.quizBest)
            ? Math.max(0, Math.min(100, Math.round(raw.quizBest)))
            : 0,
        createdAt,
        updatedAt,
      };
    case 'reports':
      return {
        ownerId: id,
        items: clampMapList(raw.items, 200),
        createdAt,
        updatedAt,
      };
    case 'mod':
      return {
        visibility: 'public',
        hidden: clampStringList(raw.hidden, 1000),
        verified: clampStringList(raw.verified, 1000),
        suspended: clampStringList(raw.suspended, 1000),
        resolved: clampStringList(raw.resolved, 1000),
        locked: clampStringList(raw.locked, 1000),
        log: clampMapList(raw.log, 300),
        ann: raw.ann && typeof raw.ann === 'object' ? raw.ann : null,
        updatedAt,
      };
    case 'feeds':
      return {
        visibility: 'public',
        items: clampMapList(raw.items, 400).filter(
          (item) => typeof item.url === 'string' && /^https:\/\/[^\s"<>]+$/i.test(item.url),
        ),
        hidden: clampStringList(raw.hidden, 400),
        by: clampString(raw.by || currentUid, 128),
        updatedAt,
      };
    default:
      return { ...raw, updatedAt };
  }
}

export function createEwlBackend() {
  const activeUnsubs: Unsubscribe[] = [];

  function track(unsub: Unsubscribe): Unsubscribe {
    activeUnsubs.push(unsub);
    return unsub;
  }

  function clearSubscriptions(): void {
    while (activeUnsubs.length) {
      const fn = activeUnsubs.pop();
      try {
        fn?.();
      } catch {
        // Ignore cleanup errors
      }
    }
  }

  async function savePrivateContact(
    uid: string,
    contact: { phone?: string; whatsapp?: string; email?: string },
  ): Promise<void> {
    const user = auth.currentUser;
    if (!user || user.uid !== uid) return;
    const ref = doc(db, 'users', uid);
    const path = `users/${uid}`;
    try {
      const existing = await getDoc(ref);
      const prev = existing.exists() ? existing.data() : {};
      const payload = {
        uid,
        email: clampString(contact.email ?? prev.email ?? user.email ?? '', 160),
        phone: clampString(contact.phone ?? prev.phone ?? '', 40),
        whatsapp: clampString(contact.whatsapp ?? prev.whatsapp ?? '', 40),
        displayName: clampString(user.displayName ?? prev.displayName ?? '', 120),
        photoURL: clampString(user.photoURL ?? prev.photoURL ?? '', 500),
        createdAt: existing.exists() && prev.createdAt ? prev.createdAt : serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(ref, payload);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }

  async function ensurePrivateUserDoc(user: User): Promise<Record<string, unknown>> {
    const ref = doc(db, 'users', user.uid);
    const path = `users/${user.uid}`;
    try {
      const snap = await getDoc(ref);
      if (snap.exists()) {
        return normalizeDocTimestamps(snap.data());
      }
      const payload = {
        uid: user.uid,
        email: clampString(user.email ?? '', 160),
        phone: '',
        whatsapp: '',
        displayName: clampString(user.displayName ?? '', 120),
        photoURL: clampString(user.photoURL ?? '', 500),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(ref, payload);
      return {
        uid: user.uid,
        email: payload.email,
        phone: '',
        whatsapp: '',
        displayName: payload.displayName,
        photoURL: payload.photoURL,
      };
    } catch (error) {
      logFirestoreError(error, OperationType.WRITE, path);
      return {};
    }
  }

  const dbAdapter = {
    doc(rawPath: string) {
      const { col, id } = parsePath(rawPath);
      const ref = doc(db, col, id);
      const fullPath = `${col}/${id}`;

      return {
        async get() {
          try {
            const snap = await getDoc(ref);
            return {
              id: snap.id,
              exists: snap.exists(),
              data: () => (snap.exists() ? normalizeDocTimestamps(snap.data()) : undefined),
              _rawCreatedAt: snap.exists() ? snap.data()?.createdAt : null,
            };
          } catch (error) {
            handleFirestoreError(error, OperationType.GET, fullPath);
          }
        },

        async set(nextData: Record<string, unknown>) {
          const uid = auth.currentUser?.uid || '';
          try {
            const existingSnap = await getDoc(ref);
            const existingCreatedAt = existingSnap.exists()
              ? existingSnap.data()?.createdAt
              : null;

            // Split private contact PII into users/{uid} when saving profiles/{uid}
            if (col === 'profiles' && id === uid) {
              await savePrivateContact(uid, {
                phone: typeof nextData.phone === 'string' ? nextData.phone : undefined,
                whatsapp: typeof nextData.whatsapp === 'string' ? nextData.whatsapp : undefined,
                email: typeof nextData.email === 'string' ? nextData.email : undefined,
              });
            }

            const shaped = shapePayloadForCollection(
              col,
              id,
              nextData,
              existingCreatedAt,
              uid,
            );
            await setDoc(ref, shaped);
          } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, fullPath);
          }
        },

        async delete() {
          try {
            await deleteDoc(ref);
          } catch (error) {
            handleFirestoreError(error, OperationType.DELETE, fullPath);
          }
        },

        onSnapshot(
          cb: (snap: { id: string; exists: boolean; data: () => Record<string, unknown> | undefined }) => void,
          errCb?: (e: unknown) => void,
        ) {
          return track(
            onSnapshot(
              ref,
              (snap) => {
                cb({
                  id: snap.id,
                  exists: snap.exists(),
                  data: () => (snap.exists() ? normalizeDocTimestamps(snap.data()) : undefined),
                });
              },
              (error) => {
                logFirestoreError(error, OperationType.GET, fullPath);
                errCb?.(error);
              },
            ),
          );
        },
      };
    },

    subscribePublicCollection(
      colName: string,
      maxDocs: number,
      cb: (docs: { id: string; data: () => Record<string, unknown> }[]) => void,
      errCb?: (e: unknown) => void,
    ) {
      const q = query(
        collection(db, colName),
        where('visibility', '==', 'public'),
        limit(Math.min(maxDocs, 500)),
      );
      return track(
        onSnapshot(
          q,
          (snap) => {
            cb(
              snap.docs.map((d) => ({
                id: d.id,
                data: () => normalizeDocTimestamps(d.data()),
              })),
            );
          },
          (error) => {
            logFirestoreError(error, OperationType.LIST, colName);
            errCb?.(error);
          },
        ),
      );
    },

    subscribeAdminCollection(
      colName: string,
      maxDocs: number,
      cb: (docs: { id: string; data: () => Record<string, unknown> }[]) => void,
      errCb?: (e: unknown) => void,
    ) {
      const q = query(collection(db, colName), limit(Math.min(maxDocs, 500)));
      return track(
        onSnapshot(
          q,
          (snap) => {
            cb(
              snap.docs.map((d) => ({
                id: d.id,
                data: () => normalizeDocTimestamps(d.data()),
              })),
            );
          },
          (error) => {
            logFirestoreError(error, OperationType.LIST, colName);
            errCb?.(error);
          },
        ),
      );
    },

    subscribeDirectMessages(
      uid: string,
      cb: (msgs: Record<string, unknown>[]) => void,
      errCb?: (e: unknown) => void,
    ) {
      const q = query(
        collection(db, 'directMessages'),
        where('participants', 'array-contains', uid),
        limit(500),
      );
      return track(
        onSnapshot(
          q,
          (snap) => {
            const list = snap.docs.map((d) => normalizeDocTimestamps(d.data()));
            cb(list);
          },
          (error) => {
            logFirestoreError(error, OperationType.LIST, 'directMessages');
            errCb?.(error);
          },
        ),
      );
    },

    subscribeThreadReads(
      uid: string,
      cb: (readsByUser: Record<string, Record<string, number>>) => void,
      errCb?: (e: unknown) => void,
    ) {
      const q = query(
        collection(db, 'threadReads'),
        where('participants', 'array-contains', uid),
        limit(200),
      );
      return track(
        onSnapshot(
          q,
          (snap) => {
            const map: Record<string, Record<string, number>> = {};
            snap.docs.forEach((d) => {
              const v = d.data();
              const readerUid = String(v.readerUid || '');
              if (readerUid && v.reads && typeof v.reads === 'object') {
                map[readerUid] = Object.assign(map[readerUid] || {}, v.reads);
              }
            });
            cb(map);
          },
          (error) => {
            logFirestoreError(error, OperationType.LIST, 'threadReads');
            errCb?.(error);
          },
        ),
      );
    },

    async sendDirectMessage(params: {
      toUid: string;
      lk: string;
      text: string;
      k?: string;
      d?: Record<string, unknown>;
    }): Promise<void> {
      const fromUid = auth.currentUser?.uid;
      if (!fromUid) throw new Error('Sign in required');
      const toUid = clampString(params.toUid, 128);
      if (!toUid || toUid === fromUid) throw new Error('Invalid recipient');
      const msgId = randomId();
      const k = VALID_MSG_KINDS.has(params.k || '') ? params.k || '' : '';
      const payload: Record<string, unknown> = {
        id: msgId,
        fromUid,
        toUid,
        participants: [fromUid, toUid],
        lk: clampString(params.lk, 200),
        text: clampString(params.text, 2000),
        k,
        del: false,
        at: Date.now(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (params.d && typeof params.d === 'object' && !Array.isArray(params.d)) {
        payload.d = params.d;
      }
      const path = `directMessages/${msgId}`;
      try {
        await setDoc(doc(db, 'directMessages', msgId), payload);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },

    async softDeleteDirectMessage(msgId: string): Promise<void> {
      const path = `directMessages/${msgId}`;
      try {
        await updateDoc(doc(db, 'directMessages', msgId), {
          del: true,
          text: '',
          k: '',
          d: deleteField(),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },

    async updateThreadReadReceipt(
      otherUid: string,
      readsDelta: Record<string, number>,
    ): Promise<void> {
      const readerUid = auth.currentUser?.uid;
      if (!readerUid || !otherUid || readerUid === otherUid) return;
      const readId = `${readerUid}__${otherUid}`;
      const ref = doc(db, 'threadReads', readId);
      const path = `threadReads/${readId}`;
      try {
        const snap = await getDoc(ref);
        const existingReads =
          snap.exists() && snap.data()?.reads && typeof snap.data()?.reads === 'object'
            ? { ...(snap.data()?.reads as Record<string, number>) }
            : {};
        for (const [k, v] of Object.entries(readsDelta)) {
          existingReads[k] = Math.max(existingReads[k] || 0, v);
        }
        const payload = {
          readerUid,
          otherUid,
          participants: [readerUid, otherUid],
          reads: sanitizeMap(existingReads, 300),
          createdAt: snap.exists() && snap.data()?.createdAt ? snap.data()?.createdAt : serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        await setDoc(ref, payload);
      } catch (error) {
        logFirestoreError(error, OperationType.WRITE, path);
      }
    },
  };

  const assets = {
    async upload(blob: Blob): Promise<{ id: string }> {
      const uid = auth.currentUser?.uid;
      if (!uid) throw new Error('Sign in required');
      const dataUrl = await blobToDataUrl(blob);
      if (dataUrl.length > 345000) {
        throw new Error('Image too large after compression');
      }
      const mimeType = VALID_MIME.has(blob.type) ? blob.type : 'image/jpeg';
      const id = 'img_' + randomId();
      const path = `media/${id}`;
      try {
        await setDoc(doc(db, 'media', id), {
          id,
          ownerId: uid,
          visibility: 'public',
          mimeType,
          dataUrl,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        mediaCache.set(id, dataUrl);
        return { id };
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },

    async delete(id: string): Promise<void> {
      if (!id) return;
      mediaCache.delete(id);
      const path = `media/${id}`;
      try {
        await deleteDoc(doc(db, 'media', id));
      } catch (error) {
        logFirestoreError(error, OperationType.DELETE, path);
      }
    },

    getCachedUrl(id: string): string {
      return mediaCache.get(id) || '';
    },

    async resolveUrl(id: string): Promise<string | null> {
      if (!id) return null;
      if (mediaCache.has(id)) return mediaCache.get(id)!;
      if (mediaInFlight.has(id)) return mediaInFlight.get(id)!;

      const p = (async () => {
        try {
          const snap = await getDoc(doc(db, 'media', id));
          if (snap.exists()) {
            const url = String(snap.data()?.dataUrl || '');
            if (url.startsWith('data:image/')) {
              mediaCache.set(id, url);
              return url;
            }
          }
          return null;
        } catch (error) {
          logFirestoreError(error, OperationType.GET, `media/${id}`);
          return null;
        } finally {
          mediaInFlight.delete(id);
        }
      })();

      mediaInFlight.set(id, p);
      return p;
    },
  };

  const downloads = {
    async save(opts: { filename: string; data: string | Blob }): Promise<void> {
      const blob =
        opts.data instanceof Blob
          ? opts.data
          : new Blob([opts.data], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = opts.filename || 'download';
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        a.remove();
        URL.revokeObjectURL(url);
      }, 1000);
    },
  };

  return {
    db: dbAdapter,
    assets,
    downloads,
    jsPDF,
    signInWithGoogle,
    signOutUser,
    ensurePrivateUserDoc,
    clearSubscriptions,
  };
}

export type EwlBackend = ReturnType<typeof createEwlBackend>;
