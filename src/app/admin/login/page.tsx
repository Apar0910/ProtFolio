'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { loginAction, loginWithGoogleAction } from './actions';

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginAction, null);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0d0f12] px-4 font-sans text-slate-100 antialiased selection:bg-teal-500/30 selection:text-teal-200">
      {/* Background Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[40%] -left-[20%] h-[80%] w-[60%] rounded-full bg-teal-900/10 blur-[120px] filter" />
        <div className="absolute -bottom-[40%] -right-[20%] h-[80%] w-[60%] rounded-full bg-blue-900/10 blur-[120px] filter" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Decorative Grid Frame */}
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-teal-500/20 via-slate-800 to-blue-500/20 opacity-70 blur-[2px] transition duration-500" />
        
        {/* Core Card */}
        <div className="relative rounded-2xl border border-slate-800/80 bg-[#12161a]/90 px-8 py-10 shadow-2xl backdrop-blur-xl">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-semibold tracking-wider text-slate-200 uppercase font-mono">
              AuRoneX
            </h1>
            <p className="mt-2 text-xs tracking-widest text-slate-400 font-mono uppercase">
              Admin Access
            </p>
          </div>

          {/* Form */}
          <form action={formAction} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="admin@auronex.com"
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3 text-sm text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                placeholder="••••••••••••"
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3 text-sm text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>

            {/* Error Message */}
            {state?.error && (
              <div role="alert" className="rounded-lg border border-red-500/20 bg-red-950/20 px-4 py-3 text-xs font-mono text-red-400 transition-all duration-300">
                <span className="font-bold uppercase mr-1">[ERR]</span> {state.error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isPending}
              className="relative w-full overflow-hidden rounded-lg bg-gradient-to-r from-teal-500 to-teal-600 px-4 py-3 text-sm font-mono font-medium tracking-wider text-slate-900 uppercase transition-all hover:from-teal-400 hover:to-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 disabled:opacity-50 cursor-pointer"
            >
              {isPending ? 'Verifying...' : 'Sign In'}
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center justify-between my-6 font-mono text-[9px] text-slate-500 uppercase tracking-widest">
            <span className="h-[1px] flex-1 bg-slate-900"></span>
            <span className="mx-3 text-[8px]">OR</span>
            <span className="h-[1px] flex-1 bg-slate-900"></span>
          </div>

          {/* Google OAuth Button Form */}
          <form action={loginWithGoogleAction}>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2.5 rounded-lg border border-slate-800 bg-[#0d1013] hover:bg-[#12161a] transition-all px-4 py-3 text-xs font-mono tracking-wider text-slate-300 uppercase cursor-pointer focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>
          </form>

          {/* Back to AuRoneX Link */}
          <div className="mt-8 text-center border-t border-slate-900 pt-6">
            <Link
              href="/"
              className="text-[10px] font-mono tracking-widest text-slate-500 hover:text-teal-400 transition-colors duration-200 uppercase flex items-center justify-center gap-1.5"
            >
              <span>&lt;</span> Back to AuRoneX
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
