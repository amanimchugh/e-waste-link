# E-Waste Link Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Default Deny**: Any unmatched path or unlisted operation is unconditionally denied.
2. **PII Isolation**: User contact PII (`email`, `phone`, `whatsapp`) lives exclusively in `/users/{uid}` and is readable/writable ONLY by `uid == request.auth.uid` or a verified admin. Public business profiles in `/profiles/{uid}` never store personal contact PII.
3. **Participant-Isolated Messaging**: `/directMessages/{msgId}` and `/threadReads/{readId}` enforce `request.auth.uid in resource.data.participants` on both `get` and `list`. No third-party member can ever read or query messages between two other users.
4. **Immutable Ownership & Timestamps**: `ownerId`, `fromUid`, `readerUid`, and `createdAt` cannot be modified after creation. `createdAt == request.time` on create; `updatedAt == request.time` on create and update.
5. **Verified Users & Anti-Spoofing**: All authenticated writes require `request.auth.token.email_verified == true`. Admin checks require either a trusted `/admins/{uid}` document or `request.auth.token.email == 'amani.mchugh@gmail.com' && request.auth.token.email_verified == true`.
6. **Terminal State Locking**: Once a direct message is deleted (`del == true`), non-admins cannot modify or restore it.
7. **Strict Key & Size Enforcement**: Every entity uses an explicit `isValid[Entity](data)` helper enforcing `hasAll`, `hasOnly`, type checks, string `.size()` caps, regex ID validation, and bounded array `.size()` limits with element-type guards.
8. **No Blanket Reads or Client Delegation**: Every `allow list` rule evaluates `resource.data` directly (e.g., `resource.data.visibility == 'public'` or `request.auth.uid in resource.data.participants`).

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Self-Assigned Admin Escalation**: Non-admin creates `/admins/attackerUid` with `{ uid: "attackerUid", role: "admin", ... }` -> MUST return `PERMISSION_DENIED`.
2. **Email Spoofing Without Verification**: Unverified token (`email_verified: false`) with email `amani.mchugh@gmail.com` writes `/mod/state` -> MUST return `PERMISSION_DENIED`.
3. **PII Blanket Read**: Authenticated user `bob` attempts `get` on `/users/alice` -> MUST return `PERMISSION_DENIED`.
4. **Shadow Field Injection on Profile**: Owner updates `/profiles/alice` adding ghost field `isVerified: true` -> MUST return `PERMISSION_DENIED`.
5. **Cross-Participant Message Eavesdropping**: User `carol` attempts `get` or `list` on `/directMessages/{msgId}` where `participants: ["alice", "bob"]` -> MUST return `PERMISSION_DENIED`.
6. **Sender Identity Spoofing in Message**: User `bob` creates `/directMessages/m1` with `fromUid: "alice", toUid: "bob", participants: ["alice", "bob"]` -> MUST return `PERMISSION_DENIED`.
7. **Terminal State Unlock on Deleted Message**: Sender `alice` updates `/directMessages/m1` (where `existing.del == true`) setting `del: false, text: "restored"` -> MUST return `PERMISSION_DENIED`.
8. **ID Poisoning Attack**: User `alice` creates `/directMessages/<200-char-invalid-id>` with spaces/slashes -> MUST return `PERMISSION_DENIED`.
9. **Timestamp Forgery**: User `alice` creates `/profiles/alice` with client-forged `createdAt` != `request.time` -> MUST return `PERMISSION_DENIED`.
10. **Immutable Field Tampering**: User `alice` updates `/listings/alice` changing `ownerId` to `"bob"` or modifying `createdAt` -> MUST return `PERMISSION_DENIED`.
11. **Value Poisoning / Oversized Array**: User `alice` writes `/listings/alice` with `items` length 101 or `name` length 500 -> MUST return `PERMISSION_DENIED`.
12. **Unauthorized Report Scraping**: Non-admin `bob` attempts `list` on `/reports` or `get` on `/reports/alice` -> MUST return `PERMISSION_DENIED`.
