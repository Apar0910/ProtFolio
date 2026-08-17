'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  links: Array<{ label: string; href: string }>;
}

export default function MobileNav({ isOpen, onClose, links }: MobileNavProps) {
  const drawerRef = useRef<HTMLDivElement>(null);

  // Prevent scroll when overlay drawer is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Focus trap inside mobile navigation drawer
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab') {
        if (!drawerRef.current) return;
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a, button, [tabindex="0"]'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            last.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === last) {
            first.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden font-sans">
      {/* Dim backdrop overlay */}
      <div
        className="fixed inset-0 bg-slate-900/60 dark:bg-[#040609]/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer box body */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Menu"
        className="relative ml-auto flex h-full w-full max-w-xs flex-col bg-background border-l border-border px-6 py-6 shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-border pb-4 mb-8">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-primary"></span>
            <span className="font-mono text-xs font-bold tracking-wider text-foreground uppercase">
              Menu Registry
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu drawer"
            className="rounded border border-border bg-surface px-2.5 py-1 font-mono text-[10px] text-muted-foreground hover:text-primary transition-all cursor-pointer"
          >
            [ESC_CLOSE]
          </button>
        </div>

        <nav className="flex-1 space-y-6">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={onClose}
              className="block font-mono text-sm font-bold tracking-wider uppercase text-muted-foreground hover:text-primary transition-colors py-2 border-b border-border/50 hover:border-primary/20"
            >
              &gt; {link.label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-border pt-6 mt-8 font-mono text-[9px] text-muted-foreground/60 uppercase tracking-widest text-center">
          AuRoneX Telemetry Client v1.0
        </div>
      </div>
    </div>
  );
}
