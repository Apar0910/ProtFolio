'use client';

import React from 'react';
import LogoutButton from './LogoutButton';

interface HeaderProps {
  email: string;
  onMenuOpen: () => void;
}

export default function Header({ email, onMenuOpen }: HeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-900 bg-[#12161a]/90 px-6 backdrop-blur-md">
      {/* Mobile Hamburger Button */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuOpen}
          aria-label="Open navigation menu"
          className="rounded-lg border border-slate-800 bg-[#0d1013] p-2 text-slate-400 hover:text-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500/30 lg:hidden cursor-pointer"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <span className="hidden font-mono text-[10px] tracking-wider text-slate-500 uppercase lg:inline">
          System Console Active
        </span>
      </div>

      {/* Identity Profile & Sign Out */}
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-mono font-semibold tracking-wider text-slate-300">
            {email}
          </span>
          <span className="text-[9px] font-mono tracking-wider text-teal-400/80">
            Role: Primary Admin
          </span>
        </div>
        <div className="h-4 w-px bg-slate-800" />
        <LogoutButton />
      </div>
    </header>
  );
}
