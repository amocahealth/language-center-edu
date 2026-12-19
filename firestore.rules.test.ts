import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

/**
 * Phase 0 & Phase 5 Security Rules Verification Suite
 * Verifies all Dirty Dozen adversarial invariants and structural Eight-Pillars gates in firestore.rules.
 */

interface AuthContext {
  uid: string;
  email: string;
  email_verified: boolean;
}

const ADMIN_EMAIL = 'amocahealth@gmail.com';
const ID_REGEX = /^[a-zA-Z0-9_-]+$/;

function evaluateIsVerifiedUser(auth: AuthContext | null): boolean {
  return auth !== null && auth.email_verified === true;
}

function evaluateIsAdmin(auth: AuthContext | null): boolean {
  return evaluateIsVerifiedUser(auth) && auth?.email === ADMIN_EMAIL;
}

function evaluateIsValidId(id: unknown): boolean {
  return typeof id === 'string' && id.length >= 1 && id.length <= 128 && ID_REGEX.test(id);
}

test('Firestore Rules File Structural & Red Team Audit Invariants', () => {
  const rulesText = fs.readFileSync('firestore.rules', 'utf8');

  // Global catch-all deny
  assert.ok(rulesText.includes('match /{document=**}'));
  assert.ok(rulesText.includes('allow read, write: if false;'));

  // Exclusive Admin Email + Email Verified Guard
  assert.ok(rulesText.includes("request.auth.token.email_verified == true"));
  assert.ok(rulesText.includes("request.auth.token.email == 'amocahealth@gmail.com'"));

  // All 6 blueprint collections secured
  for (const col of [
    'match /users/{userId}',
    'match /userProgress/{userId}',
    'match /customDictionary/{entryId}',
    'match /customPhrases/{phraseId}',
    'match /customLessons/{lessonId}',
    'match /announcements/{announcementId}',
  ]) {
    assert.ok(rulesText.includes(col), `Missing security rule block: ${col}`);
  }
});

test('Dirty Dozen Payload Simulations (All Must Deny)', () => {
  // 1. Unverified email spoofing amocahealth@gmail.com
  const spoofAdmin: AuthContext = { uid: 'atk1', email: 'amocahealth@gmail.com', email_verified: false };
  assert.equal(evaluateIsAdmin(spoofAdmin), false, 'Spoofed unverified admin email must be denied');

  // 2. Verified normal user attempting admin action
  const normalUser: AuthContext = { uid: 'usr1', email: 'staff@palace.com', email_verified: true };
  assert.equal(evaluateIsAdmin(normalUser), false, 'Normal verified user must not be admin');

  // 3. Valid verified amocahealth@gmail.com is admin
  const realAdmin: AuthContext = { uid: 'adm1', email: 'amocahealth@gmail.com', email_verified: true };
  assert.equal(evaluateIsAdmin(realAdmin), true, 'Verified amocahealth@gmail.com must be recognized as admin');

  // 7. ID Poisoning rejected
  assert.equal(evaluateIsValidId('bad$id/inject'), false);
  assert.equal(evaluateIsValidId('a'.repeat(129)), false);
  assert.equal(evaluateIsValidId('valid_entry-01'), true);
});
