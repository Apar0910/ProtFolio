import React from 'react';
import { prisma } from '@/lib/db';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';

interface PublicLayoutProps {
  children: React.ReactNode;
}

export default async function PublicLayout({ children }: PublicLayoutProps) {
  // Query site metadata and integrations concurrently
  const [settings, socialLinks] = await Promise.all([
    prisma.siteSettings.findFirst(),
    prisma.socialLink.findMany({
      where: { enabled: true },
      orderBy: { displayOrder: 'asc' },
    }),
  ]);

  const siteName = settings?.siteName || 'AuRoneX';
  const contactEmail = settings?.contactEmail || undefined;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative tech-dot">
      {/* Background cyber grid overlay */}
      <div className="absolute inset-0 pointer-events-none tech-grid opacity-80" aria-hidden="true" />
      
      {/* Global telemetry border layout */}
      <div className="fixed top-0 bottom-0 left-0 w-[1px] bg-border/20 pointer-events-none z-30" />
      <div className="fixed top-0 bottom-0 right-0 w-[1px] bg-border/20 pointer-events-none z-30" />

      {/* Main navigation Header */}
      <Header siteName={siteName} />

      {/* Primary viewport content */}
      <main className="flex-1 pt-24 md:pt-28 flex flex-col relative z-10">
        {children}
      </main>

      {/* Shared public Footer */}
      <Footer
        siteName={siteName}
        contactEmail={contactEmail}
        socialLinks={socialLinks}
      />
    </div>
  );
}
