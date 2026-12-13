import { createHmac, timingSafeEqual } from 'node:crypto';
import type { NextRequest } from 'next/server';

// Session cookie value derived from ADMIN_PASSWORD, so the cookie never holds the password itself.
// Returns null when ADMIN_PASSWORD is unset or empty (admin access fails closed).
export function adminSessionToken(): string | null {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return null;
  return createHmac('sha256', password).update('admin_session').digest('hex');
}

export function isAdminRequest(request: NextRequest): boolean {
  const token = adminSessionToken();
  if (!token) return false;
  const cookie = request.cookies.get('admin_token')?.value;
  if (!cookie) return false;
  const a = Buffer.from(cookie);
  const b = Buffer.from(token);
  // Byte-length check (not string length) so a non-ASCII cookie cannot make timingSafeEqual throw.
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
