import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'admin_auth';

export function getExpectedAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || '1234';
}

export function isAdminAuthenticated(): boolean {
  const cookieStore = cookies();
  return cookieStore.get(ADMIN_COOKIE_NAME)?.value === 'true';
}
