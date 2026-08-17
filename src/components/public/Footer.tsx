import React from 'react';
import Link from 'next/link';
import type { SocialLink } from '@prisma/client';
import { Container } from './UIPrimitives';

interface FooterProps {
  socialLinks?: SocialLink[];
  contactEmail?: string;
  siteName?: string;
}

export default function Footer({ socialLinks = [], contactEmail, siteName = 'AuRoneX' }: FooterProps) {
  const currentYear = new Date().getFullYear();

  // Primary navigation links for the footer
  const links = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Lab Registry', href: '#lab' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="border-t border-border bg-background/95 backdrop-blur-md text-muted-foreground font-sans">
      <Container className="py-12 md:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Logo & Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 bg-primary"></span>
              <span className="font-mono text-sm font-bold tracking-wider text-foreground uppercase">
                {siteName}
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Immersive portfolio detailing multi-disciplinary projects across aerospace structures, robotics prototyping, and full-stack software architectures.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-mono font-bold tracking-wider text-foreground uppercase">
              Telemetry Index
            </h4>
            <ul className="space-y-2 text-[11px] font-mono">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-primary transition-colors duration-200 flex items-center gap-1.5"
                  >
                    <span className="text-border group-hover:text-primary">&gt;</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials Connection */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-mono font-bold tracking-wider text-foreground uppercase">
              Data Integrations
            </h4>
            {socialLinks.length === 0 ? (
              <div className="text-[10px] italic text-muted-foreground/60 font-mono">
                No integrations connected.
              </div>
            ) : (
              <ul className="space-y-2 text-[11px] font-mono">
                {socialLinks.map((soc) => (
                  <li key={soc.id}>
                    <a
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors duration-200 uppercase"
                    >
                      {soc.platform.toLowerCase()}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Active Status */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-mono font-bold tracking-wider text-foreground uppercase">
              System Telemetry
            </h4>
            <div className="rounded border border-border bg-surface p-3 space-y-2 font-mono text-[10px]">
              <div className="flex justify-between">
                <span className="text-muted-foreground/60">STATUS:</span>
                <span className="text-success font-bold flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse"></span>
                  OPERATIONAL
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground/60">HOSTING:</span>
                <span className="text-foreground">EDGE_CDN</span>
              </div>
              {contactEmail && (
                <div className="border-t border-border/60 pt-2 flex flex-col gap-0.5">
                  <span className="text-muted-foreground/60 uppercase">COMMS:</span>
                  <a href={`mailto:${contactEmail}`} className="text-primary truncate hover:underline">
                    {contactEmail}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="mt-12 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-muted-foreground/60">
          <div>
            &copy; {currentYear} {siteName}. ALL RIGHTS RESERVED.
          </div>
          <div className="flex gap-4">
            <Link href="/admin/login" className="hover:text-primary transition-colors flex items-center gap-0.5">
              Admin <span className="text-[8px] font-sans font-light">↗</span>
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
