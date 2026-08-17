'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigationGroups } from './Sidebar';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden font-sans select-none">
      {/* Overlay backdrop */}
      <div
        className="fixed inset-0 bg-[#07090b]/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative flex w-full max-w-xs flex-col bg-[#12161a] py-6 shadow-2xl border-r border-slate-900 animate-slide-in">
        {/* Close Button */}
        <div className="absolute top-4 right-4">
          <button
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-lg border border-slate-800 bg-[#0d1013] p-2 text-slate-400 hover:text-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500/30 cursor-pointer"
          >
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Brand Header */}
        <div className="px-6 mb-6">
          <Link href="/admin" onClick={onClose} className="font-mono text-base font-bold tracking-wider text-slate-200 uppercase">
            AuRoneX <span className="text-teal-400 font-sans font-light">CMS</span>
          </Link>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 px-4 space-y-6 overflow-y-auto">
          {navigationGroups.map((group) => (
            <div key={group.title} className="space-y-1">
              <h3 className="px-2 text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase">
                {group.title}
              </h3>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={`group flex items-center rounded-lg px-2.5 py-1.5 text-xs font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-teal-500/50 ${
                          isActive
                            ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20'
                            : 'text-slate-400 border border-transparent hover:bg-slate-800/40 hover:text-slate-200'
                        }`}
                      >
                        {item.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}
