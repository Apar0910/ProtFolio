'use client';

import React from 'react';
import { logoutAction } from '@/app/admin/login/actions';

export default function LogoutButton() {
  return (
    <button
      onClick={() => logoutAction()}
      className="rounded-lg border border-slate-800 bg-[#0d1013] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400 transition-colors hover:border-red-500/30 hover:bg-red-950/10 hover:text-red-400 focus:outline-none focus:ring-1 focus:ring-red-500/30 focus-visible:ring-2 cursor-pointer"
    >
      Sign Out
    </button>
  );
}
