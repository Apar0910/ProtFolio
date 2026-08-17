'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from './UIPrimitives';
import MobileNav from './MobileNav';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
  siteName?: string;
}

export default function Header({ siteName = 'AuRoneX' }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scrolling to alter transparency and borders on header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Lab', href: '#lab' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 font-sans ${
        isScrolled
          ? 'bg-background/90 border-b border-border backdrop-blur-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand identity */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="h-2.5 w-2.5 bg-primary group-hover:scale-125 transition-transform duration-300"></span>
          <span className="font-mono text-sm font-bold tracking-wider text-foreground uppercase">
            {siteName}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-8 font-mono text-[10px] font-bold uppercase tracking-wider">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Action Button & Hamburger Toggle */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Link href="#contact" className="hidden sm:inline-block">
            <Button variant="tech" size="sm">
              [INITIATE_COMMS]
            </Button>
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-expanded={isMenuOpen}
            aria-label="Open navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded border border-border bg-surface text-muted-foreground hover:text-primary hover:border-primary/45 transition-all cursor-pointer lg:hidden"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Drawer Overlay for Mobile Links */}
      <MobileNav isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} links={navLinks} />
    </header>
  );
}
