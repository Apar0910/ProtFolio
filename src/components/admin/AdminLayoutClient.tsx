'use client';

import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import MobileNav from './MobileNav';

interface AdminLayoutClientProps {
  children: React.ReactNode;
  email: string;
}

export default function AdminLayoutClient({ children, email }: AdminLayoutClientProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0d0f12] text-slate-100 antialiased font-sans select-none">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile navigation drawer */}
      <MobileNav isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <Header email={email} onMenuOpen={() => setIsMenuOpen(true)} />

        {/* Content body */}
        <main className="flex-1 overflow-y-auto px-6 py-8 selection:bg-teal-500/20 selection:text-teal-300">
          <div className="mx-auto max-w-6xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
