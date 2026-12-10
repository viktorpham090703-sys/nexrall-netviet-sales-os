/**
 * Chống dò mật khẩu: đếm số lần thử xác thực theo (định danh + IP) trong 1 cửa sổ thời gian.
 * Lưu ở D1 bằng một UPSERT nguyên tử thay vì tách SELECT/UPDATE — KV không có atomic increment,
 * còn read-before-write cho phép nhiều request song song cùng vượt qua một ngưỡng cũ.
 * Không cần TTL: cửa sổ tự hết hạn dựa vào window_start, hàng cũ tự "nguội" (không còn chặn)
 * dù chưa bị dọn — số hàng phát sinh tối đa bằng số cặp (định danh, IP) từng gõ sai, không đáng kể.
 */
import { now } from './util.js';

const WINDOW_SEC = 15 * 60; // 15 phút
const MAX_ATTEMPTS = 5;

const rlKey = (identifier, ip) => (String(identifier || '').trim().toLowerCase() + '|' + String(ip || '')).slice(0, 220);

/** Lấy IP client — Nexrall/Cloudflare Worker luôn tự gắn header cf-connecting-ip ở edge, client
 * KHÔNG ghi đè được header này. KHÔNG fallback sang x-forwarded-for: đó là header client tự gửi
 * được, nếu tin vào nó thì đổi 1 giá trị x-forwarded-for tuỳ ý mỗi request là né được khoá đăng
 * nhập (khoá tính theo định danh+IP). Thiếu cf-connecting-ip (vd chạy ngoài Cloudflare) → 'unknown'
 * dùng chung cho mọi request, vẫn khoá được vì gộp theo (định danh, 'unknown'). */
export function clientIp(request) {
  return request.headers.get('cf-connecting-ip') || 'unknown';
}

/** Atomically reserve one authentication attempt for (identifier + IP).
 * Incrementing before password verification prevents parallel requests from all passing
 * a separate read/check step at the same time. A successful login clears the counter.
 */
export async function consumeLoginAttempt(env, identifier, ip) {
  const key = rlKey(identifier, ip);
  const t = now();
  const row = await env.DB.prepare(
    `INSERT INTO nv_login_attempts (rl_key,count,window_start,updated_at) VALUES (?,1,?,?)
     ON CONFLICT(rl_key) DO UPDATE SET
       count=CASE WHEN excluded.window_start - nv_login_attempts.window_start >= ? THEN 1 ELSE nv_login_attempts.count+1 END,
       window_start=CASE WHEN excluded.window_start - nv_login_attempts.window_start >= ? THEN excluded.window_start ELSE nv_login_attempts.window_start END,
       updated_at=excluded.updated_at
     RETURNING count,window_start`
  ).bind(key, t, t, WINDOW_SEC, WINDOW_SEC).first();

  const count = Number(row?.count || 0);
  const windowStart = Number(row?.window_start || t);
  const elapsed = Math.max(0, t - windowStart);
  return count > MAX_ATTEMPTS
    ? { blocked: true, retryAfterSec: Math.max(1, WINDOW_SEC - elapsed), count }
    : { blocked: false, count };
}

/** Đăng nhập đúng → xoá bộ đếm để không cộng dồn sang lần sau. */
export async function clearLoginAttempts(env, identifier, ip) {
  await env.DB.prepare('DELETE FROM nv_login_attempts WHERE rl_key=?').bind(rlKey(identifier, ip)).run();
}
