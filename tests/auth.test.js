import test from 'node:test';
import assert from 'node:assert/strict';
import { hashPassword, verifyPassword, newSetupToken, hashSetupToken } from '../server/lib/auth.js';

test('password hashes are salted and verify only the matching password', async () => {
  const first = await hashPassword('A-long-test-password-2026!');
  const second = await hashPassword('A-long-test-password-2026!');
  assert.notEqual(first, second, 'each password hash must use a fresh salt');
  assert.equal(await verifyPassword('A-long-test-password-2026!', first), true);
  assert.equal(await verifyPassword('incorrect-password', first), false);
  assert.equal(await verifyPassword('anything', ''), false);
});

test('password setup tokens are high entropy and stored as one-way hashes', async () => {
  const token = newSetupToken();
  assert.match(token, /^[a-f0-9]{64}$/);
  assert.equal(await hashSetupToken(token), await hashSetupToken(token));
  assert.notEqual(await hashSetupToken(token), token);
});
