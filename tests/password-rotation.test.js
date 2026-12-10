import test from 'node:test';
import assert from 'node:assert/strict';
import { passwordRotationAllows } from '../server/lib/password-rotation.js';

test('mandatory password rotation permits only bootstrap, logout, password change and one-time setup', () => {
  assert.equal(passwordRotationAllows('GET', '/api/bootstrap'), true);
  assert.equal(passwordRotationAllows('DELETE', '/api/session'), true);
  assert.equal(passwordRotationAllows('POST', '/api/account/password'), true);
  assert.equal(passwordRotationAllows('GET', '/api/setup-token/one-time-token'), true);
  assert.equal(passwordRotationAllows('POST', '/api/setup-token/one-time-token'), true);
  assert.equal(passwordRotationAllows('GET', '/api/customers'), false);
  assert.equal(passwordRotationAllows('POST', '/api/users'), false);
  assert.equal(passwordRotationAllows('POST', '/api/account/password/reset'), false);
});
