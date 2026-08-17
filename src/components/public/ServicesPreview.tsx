import React from 'react';
import type { Service } from '@prisma/client';
import { SectionHeading, Button } from './UIPrimitives';
import Link from 'next/link';

interface ServicesPreviewProps {
  services: Service[];
}

export default function ServicesPreview({ services }: ServicesPreviewProps) {
  if (services.length === 0) return null; // Hide if empty

  return (
    <section id="services" className="py-16 border-b border-border/60 font-sans">
      <div className="space-y-10">
        <SectionHeading
          tag="Offerings Catalogue"
          title="Freelance &amp; Consulting Services"
          description="High-precision design, consulting, and development scopes available for contract execution."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((svc) => (
            <div
              key={svc.id}
              className="rounded-xl border border-border bg-surface/40 p-6 flex flex-col justify-between h-64 hover:border-primary/40 transition-colors group"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 bg-primary"></span>
                  <h3 className="text-xs font-bold text-foreground uppercase tracking-wide group-hover:text-primary transition-colors">
                    {svc.name}
                  </h3>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-4">
                  {svc.description}
                </p>
              </div>

              {/* Pricing & Availability footer */}
              <div className="border-t border-border/40 pt-4 flex items-end justify-between font-mono text-[9px]">
                <div>
                  <span className="text-muted-foreground/60 block uppercase">STARTING RATE:</span>
                  <span className="text-xs font-bold text-foreground">
                    {svc.startingPrice && svc.startingPrice > 0 ? `$${svc.startingPrice}` : "Let's discuss"}
                  </span>
                </div>
                <Link href="#contact">
                  <Button variant="tech" size="sm" className="py-1.5 px-3">
                    [BOOK_SCOPE]
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
