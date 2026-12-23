/**
 * Sign-in credentials used by the specs.
 *
 * Kept out of the specs so they can be swapped for env vars without
 * touching tests, e.g.:
 *   email: process.env.ADMIN_EMAIL ?? 'admin@example.com'
 */
export const ADMIN = {
  email: 'admin@example.com',
  password: 'admin',
} as const;

export type Credentials = { email: string; password: string };

/** Deliberately wrong credentials, for the negative login case. */
export const INVALID_ADMIN: Credentials = {
  email: 'admin@parkmate.ai',
  password: 'User@123456789',
};
