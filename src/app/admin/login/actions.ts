'use server';

import { signIn, signOut } from '@/auth';
import { rateLimiter } from '@/lib/rate-limiter';
import { headers } from 'next/headers';
import { AuthError } from 'next-auth';
import { redirect } from 'next/navigation';

export async function loginAction(prevState: any, formData: FormData) {
  const headerList = await headers();
  const ip = headerList.get('x-forwarded-for')?.split(',')[0] || '127.0.0.1';

  // 1. Rate Limit check
  const isAllowed = await rateLimiter.isAllowed(ip);
  if (!isAllowed) {
    return { error: 'Too many login attempts. Locked out for 15 minutes.' };
  }

  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) {
    return { error: 'Email and password are required.' };
  }

  let isSuccess = false;

  try {
    // 2. Perform authentication via Auth.js
    await signIn('credentials', {
      email,
      password,
      redirect: false,
    });
    isSuccess = true;
  } catch (error) {
    // Handle NextAuth validation errors
    if (error instanceof AuthError) {
      await rateLimiter.recordAttempt(ip, false);
      return { error: 'Invalid email or password.' };
    }
    // Propagate other system/Next.js internal errors
    throw error;
  }

  // 3. Handle post-authentication flow
  if (isSuccess) {
    await rateLimiter.recordAttempt(ip, true);
    redirect('/admin');
  }

  return null;
}

export async function loginWithGoogleAction() {
  await signIn('google', { redirectTo: '/admin' });
}

export async function logoutAction() {
  await signOut({ redirectTo: '/admin/login' });
}
