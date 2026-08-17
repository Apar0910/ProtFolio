import { auth } from '@/auth';

/**
 * Enforces admin authorization server-side for Server Actions and API handlers.
 * Throws an error if the user is unauthenticated or not matching the primary administrator.
 */
export async function checkAdminAuth() {
  const session = await auth();

  if (!session || !session.user?.email || session.user.email !== process.env.ADMIN_EMAIL) {
    throw new Error('Unauthorized access. Administrative privileges required.');
  }

  return session.user;
}

/**
 * Server-controlled slug generator converting any raw string to a URL-safe format.
 * Only alphanumeric characters and hyphens are kept.
 */
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\a-z0-9\s-]/g, '') // remove special chars
    .replace(/[\s_]+/g, '-')       // convert spaces/underscores to hyphens
    .replace(/-+/g, '-')           // deduplicate hyphens
    .replace(/^-+|-+$/g, '');      // trim hyphens
}
