# Security Specification — L'Éclat Lexicon (Phase 0 TDD)

## 1. Data Invariants

1. **Exclusive Single-Account Administrator (`amocahealth@gmail.com`)**:
   - Administrative read/write privileges (`isAdmin()`) require `request.auth != null`, `request.auth.token.email_verified == true`, AND `request.auth.token.email == 'amocahealth@gmail.com'`.
   - No user can self-assign `accountRole: 'admin'` during `/users/{userId}` creation unless `isAdmin()` is satisfied.
   - Users cannot modify `accountRole`, `status`, `uid`, `email`, or `createdAt` on their own `/users/{userId}` record.
2. **PII Isolation (`/users/{userId}`)**:
   - User documents contain `email` (PII) and are strictly readable only by the document owner (`request.auth.uid == userId`) or `isAdmin()`.
   - Non-admin users cannot list `/users` or read another user's `/users/{otherUid}` document.
3. **Account Suspension Enforcement (`isCallerActive`)**:
   - Any non-admin learner whose `/users/{uid}.status` is `'suspended'` is immediately denied read and write access to `/userProgress`, `/customDictionary`, `/customPhrases`, `/customLessons`, and `/announcements`.
4. **Schema Blueprint, Key Whitelisting & Temporal Integrity**:
   - Every `create` and `update` invokes its standalone `isValid[Entity](incoming())` helper enforcing `hasAll`, `hasOnly`, string `.size()` bounds, bounded list sizes with index-0 type check, and ID regex `^[a-zA-Z0-9_\-]+$`.
   - All `createdAt` / `updatedAt` timestamps must strictly equal `request.time`.
5. **Query Enforcer on `list`**:
   - Non-admin `list` queries on `/customDictionary`, `/customPhrases`, `/customLessons` strictly evaluate `resource.data.isPublished == true` (and `resource.data.isActive == true` on `/announcements`), rejecting unfiltered scraping of unpublished drafts.

---

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return `PERMISSION_DENIED`)

1. **Email Spoofing Attack (Unverified Admin Email)**:
   - Token `{ uid: 'attacker1', email: 'amocahealth@gmail.com', email_verified: false }` attempts to create `/announcements/ann-1`.
2. **Self-Assigned Admin Privilege Escalation**:
   - Normal verified user `{ uid: 'user1', email: 'staff@hotel.com', email_verified: true }` creates `/users/user1` with `{ accountRole: 'admin', status: 'active', ... }`.
3. **PII Blanket Read / Cross-User Scraping**:
   - Normal user `user1` attempts `get(/users/user2)` or `list(/users)` to harvest emails.
4. **Shadow Field Injection on User Profile Update**:
   - Normal user `user1` updates `/users/user1` with valid profile fields plus ghost key `{ isVerifiedVip: true }`.
5. **Suspended User Bypassing Lockout**:
   - User `suspended1` (whose `/users/suspended1.status == 'suspended'`) attempts to update `/userProgress/suspended1` or read `/customDictionary`.
6. **Self-Unsuspend Status Tampering**:
   - User `suspended1` attempts to update `/users/suspended1` setting `{ status: 'active' }`.
7. **ID Poisoning / Oversized Path Variable**:
   - Authenticated user attempts `create` on `/userProgress/bad$id!with@illegal#chars` or 200-char ID.
8. **Unbounded Array / Type Poisoning in Bookmarks**:
   - User `user1` updates `/userProgress/user1` with `bookmarks: [12345]` (non-string element) or 350 items (`> 300`).
9. **Client Timestamp Forgery**:
   - User `user1` creates `/userProgress/user1` with a past/future `createdAt` timestamp instead of `request.time`.
10. **Immutable Field Mutation (`createdAt` / `uid`)**:
    - User `user1` updates `/userProgress/user1` changing `createdAt` or `uid`.
11. **Unfiltered Draft Scraping (`Query Trust Test`)**:
    - Normal user `user1` runs an unfiltered `list` query on `/customDictionary` where an unpublished draft (`isPublished: false`) exists.
12. **Unauthorized Curriculum Tampering**:
    - Normal user `user1` attempts `create`, `update`, or `delete` on `/customDictionary/term-1`, `/customPhrases/ph-1`, or `/customLessons/les-1`.
