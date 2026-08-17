import React from 'react';
import Link from 'next/link';
import { Button } from './UIPrimitives';

interface FinalCTAProps {
  contactEmail?: string;
}

export default function FinalCTA({ contactEmail }: FinalCTAProps) {
  const email = contactEmail || 'contact@auronex.com';

  return (
    <section id="contact" className="py-16 md:py-24 text-center font-sans border-b border-border/20">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse"></span>
          <span className="font-mono text-[9px] tracking-widest text-primary uppercase font-bold">
            [CONNECTION_PORT_OPEN]
          </span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-foreground leading-tight">
          Let&apos;s Build Something
        </h2>

        <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground max-w-lg mx-auto">
          Interested in structural mechanical analysis, CAD prototyping, or high-performance software integrations? Initiate a transmission to schedule a review.
        </p>

        <div className="pt-4">
          {/* Link to dedicated contact page */}
          <Link href="/contact">
            <Button variant="primary" size="lg">
              [SEND_MESSAGE]
            </Button>
          </Link>
        </div>

        <div className="pt-6 font-mono text-[9px] text-muted-foreground/60 uppercase tracking-wider">
          Node Address: {email} &bull; Latency: ~24hr
        </div>
      </div>
    </section>
  );
}
