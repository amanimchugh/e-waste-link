/**
 * Phase 0 Security TDD Verification Suite for E-Waste Link Firestore Rules.
 * Verifies all "Dirty Dozen" adversarial payloads defined in security_spec.md
 * against the deployed/drafted ruleset invariants.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  collectionPath: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: { uid: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expectedResult: 'PERMISSION_DENIED';
  enforcedBy: string;
}

export const DIRTY_DOZEN_PAYLOADS: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Self-Assigned Admin Escalation',
    collectionPath: '/admins/attackerUid',
    operation: 'create',
    auth: { uid: 'attackerUid', email: 'attacker@example.com', email_verified: true },
    payload: { uid: 'attackerUid', role: 'admin', createdAt: 'SERVER_TIME', updatedAt: 'SERVER_TIME' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'match /admins/{uid} allow create: if isAdmin()',
  },
  {
    id: 2,
    name: 'Email Spoofing Without Verification',
    collectionPath: '/mod/state',
    operation: 'update',
    auth: { uid: 'spoofUid', email: 'amani.mchugh@gmail.com', email_verified: false },
    payload: { visibility: 'public', hidden: [], verified: ['spoofUid'], suspended: [], resolved: [], locked: [], log: [], ann: null, updatedAt: 'SERVER_TIME' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'isAdmin() mandates isVerified() (request.auth.token.email_verified == true)',
  },
  {
    id: 3,
    name: 'PII Blanket Read on Private User Record',
    collectionPath: '/users/alice',
    operation: 'get',
    auth: { uid: 'bob', email: 'bob@example.com', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'match /users/{uid} allow get: if isVerified() && isValidId(uid) && (isOwner(uid) || isAdmin())',
  },
  {
    id: 4,
    name: 'Shadow Field Injection on Business Profile',
    collectionPath: '/profiles/alice',
    operation: 'update',
    auth: { uid: 'alice', email: 'alice@example.com', email_verified: true },
    payload: { isVerified: true, name: 'Alice Solar', updatedAt: 'SERVER_TIME' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'isValidBusinessProfile() keys().hasOnly() + affectedKeys().hasOnly()',
  },
  {
    id: 5,
    name: 'Cross-Participant Direct Message Eavesdropping',
    collectionPath: '/directMessages/msg1',
    operation: 'get',
    auth: { uid: 'carol', email: 'carol@example.com', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'request.auth.uid in existing().participants',
  },
  {
    id: 6,
    name: 'Sender Identity Spoofing in Direct Message',
    collectionPath: '/directMessages/msg2',
    operation: 'create',
    auth: { uid: 'bob', email: 'bob@example.com', email_verified: true },
    payload: { id: 'msg2', fromUid: 'alice', toUid: 'bob', participants: ['alice', 'bob'], lk: '', text: 'spoofed', k: '', del: false, at: 1700000000000 },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'incoming().fromUid == request.auth.uid',
  },
  {
    id: 7,
    name: 'Terminal State Unlock on Soft-Deleted Message',
    collectionPath: '/directMessages/msgDeleted',
    operation: 'update',
    auth: { uid: 'alice', email: 'alice@example.com', email_verified: true },
    payload: { del: false, text: 'restored', updatedAt: 'SERVER_TIME' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'existing().del == false && incoming().del == true',
  },
  {
    id: 8,
    name: 'ID Poisoning Attack',
    collectionPath: '/directMessages/' + 'x'.repeat(200),
    operation: 'create',
    auth: { uid: 'alice', email: 'alice@example.com', email_verified: true },
    payload: { id: 'x'.repeat(200), fromUid: 'alice', toUid: 'bob', participants: ['alice', 'bob'], lk: '', text: 'hi', k: '', del: false, at: 1700000000000 },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'isValidId(msgId) enforces size() <= 128 and regex ^[a-zA-Z0-9_\\-]+$',
  },
  {
    id: 9,
    name: 'Client Timestamp Forgery',
    collectionPath: '/profiles/alice',
    operation: 'create',
    auth: { uid: 'alice', email: 'alice@example.com', email_verified: true },
    payload: { ownerId: 'alice', visibility: 'public', name: 'Alice Solar', kind: 'collector', country: 'Ghana', city: 'Accra', web: '', about: '', createdAt: '1999-01-01T00:00:00Z', updatedAt: '1999-01-01T00:00:00Z' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'incoming().createdAt == request.time && incoming().updatedAt == request.time',
  },
  {
    id: 10,
    name: 'Immutable OwnerId Tampering',
    collectionPath: '/listings/alice',
    operation: 'update',
    auth: { uid: 'alice', email: 'alice@example.com', email_verified: true },
    payload: { ownerId: 'bob', items: [], deals: [], updatedAt: 'SERVER_TIME' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'incoming().ownerId == existing().ownerId && affectedKeys().hasOnly([items, deals, updatedAt])',
  },
  {
    id: 11,
    name: 'Value Poisoning / Oversized Array Payload',
    collectionPath: '/listings/alice',
    operation: 'update',
    auth: { uid: 'alice', email: 'alice@example.com', email_verified: true },
    payload: { items: Array.from({ length: 101 }, (_, i) => ({ id: 'l' + i })), deals: [], updatedAt: 'SERVER_TIME' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'isMapList(data.items, 100) enforces items.size() <= 100',
  },
  {
    id: 12,
    name: 'Unauthorized Report Scraping',
    collectionPath: '/reports',
    operation: 'list',
    auth: { uid: 'bob', email: 'bob@example.com', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'match /reports/{uid} allow list: if isAdmin()',
  },
];
