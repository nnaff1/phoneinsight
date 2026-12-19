import crypto from 'node:crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE = 'techdb_admin_session';
export const ADMIN_SESSION_MAX_AGE = 60 * 60 * 8; // 8 hours

function adminPassword(): string {
  return process.env.ADMIN_PASSWORD ?? '';
}

function sessionSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || '';
}

export function isAdminConfigured(): boolean {
  return adminPassword().length > 0;
}

/** Constant-time password comparison so failed guesses do not leak timing. */
export function verifyAdminPassword(input: string): boolean {
  const expected = adminPassword();
  if (!expected) return false;
  const a = crypto.createHash('sha256').update(input).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

function sign(payload: string): string {
  return crypto.createHmac('sha256', sessionSecret()).update(payload).digest('base64url');
}

export function createAdminSession(): { token: string; maxAge: number } {
  const expiresAt = Date.now() + ADMIN_SESSION_MAX_AGE * 1000;
  const payload = `admin.${expiresAt}`;
  return { token: `${payload}.${sign(payload)}`, maxAge: ADMIN_SESSION_MAX_AGE };
}

export function verifyAdminToken(token: string | undefined): boolean {
  if (!token || !sessionSecret()) return false;

  const lastDot = token.lastIndexOf('.');
  if (lastDot <= 0) return false;

  const payload = token.slice(0, lastDot);
  const signature = token.slice(lastDot + 1);
  const expected = sign(payload);

  const providedBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (providedBuffer.length !== expectedBuffer.length) return false;
  if (!crypto.timingSafeEqual(providedBuffer, expectedBuffer)) return false;

  const [, expiresRaw] = payload.split('.');
  const expiresAt = Number(expiresRaw);
  return Number.isFinite(expiresAt) && expiresAt > Date.now();
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return verifyAdminToken(store.get(ADMIN_COOKIE)?.value);
}
