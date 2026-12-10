import test from 'node:test';
import assert from 'node:assert/strict';
import { consumeLoginAttempt, clearLoginAttempts } from '../server/lib/ratelimit.js';

class FakeD1 {
  constructor() { this.rows = new Map(); this.lastSql = ''; }
  prepare(sql) {
    this.lastSql = sql;
    const db = this;
    return {
      bind(...args) {
        return {
          async first() {
            if (!sql.includes('INSERT INTO nv_login_attempts') || !sql.includes('RETURNING count,window_start')) {
              throw new Error('Unexpected SQL in rate-limit test');
            }
            const [key, timestamp, updatedAt, windowA, windowB] = args;
            const old = db.rows.get(key);
            const expired = !old || timestamp - old.window_start >= windowA;
            const row = expired
              ? { count: 1, window_start: timestamp, updated_at: updatedAt }
              : { count: old.count + 1, window_start: old.window_start, updated_at: updatedAt };
            db.rows.set(key, row);
            assert.equal(windowA, windowB);
            return { count: row.count, window_start: row.window_start };
          },
          async run() {
            if (!sql.startsWith('DELETE FROM nv_login_attempts')) throw new Error('Unexpected SQL in clear test');
            db.rows.delete(args[0]);
            return { success: true };
          },
        };
      },
    };
  }
}

test('login attempts are atomically counted and block after the configured threshold', async () => {
  const originalNow = Date.now;
  let clock = 1_800_000_000_000;
  Date.now = () => clock;
  try {
    const DB = new FakeD1();
    const env = { DB };
    for (let i = 0; i < 5; i++) {
      const result = await consumeLoginAttempt(env, 'USER-1', '203.0.113.10');
      assert.equal(result.blocked, false);
      assert.equal(result.count, i + 1);
    }
    const blocked = await consumeLoginAttempt(env, 'USER-1', '203.0.113.10');
    assert.equal(blocked.blocked, true);
    assert.ok(blocked.retryAfterSec > 0 && blocked.retryAfterSec <= 900);
    assert.match(DB.lastSql, /ON CONFLICT\(rl_key\) DO UPDATE/);
    assert.match(DB.lastSql, /RETURNING count,window_start/);

    clock += 901_000;
    const afterWindow = await consumeLoginAttempt(env, 'USER-1', '203.0.113.10');
    assert.deepEqual(afterWindow, { blocked: false, count: 1 });
    await clearLoginAttempts(env, 'USER-1', '203.0.113.10');
    assert.equal(DB.rows.size, 0);
  } finally {
    Date.now = originalNow;
  }
});
