import React from 'react';
import { prisma } from '@/lib/db';
import ContactForm from './ContactForm';
import { Container, SectionHeading } from '@/components/public/UIPrimitives';
import { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'AuRoneX — Contact Transmission Portal',
  description: 'Initiate a secure communication transmission to discuss mechanical engineering, product development, R&D, and full-stack software development.',
};

export default async function ContactPage() {
  // Query active services concurrently to feed the service scope drop-down menu
  const services = await prisma.service.findMany({
    where: { status: 'PUBLISHED', deletedAt: null },
    select: { name: true },
    orderBy: { name: 'asc' },
  });

  const serviceNames = services.map((s) => s.name);

  return (
    <Container className="py-16 md:py-24 relative select-none">
      {/* Background visual coordinate elements */}
      <div className="absolute inset-0 tech-grid opacity-20 pointer-events-none" />
      
      <div className="grid gap-12 lg:grid-cols-12 items-start relative z-10">
        {/* Left Column: Heading and instructions */}
        <div className="lg:col-span-5 space-y-6">
          <SectionHeading
            tag="Comms Gateway"
            title="Initiate Transmission"
            description="Secure interface to submit design specifications, CAD prototyping requests, embedded IoT schemas, or software consulting scopes."
          />

          <div className="rounded-lg border border-border bg-surface/50 p-5 space-y-4 font-mono text-[10px] text-muted-foreground leading-relaxed">
            <h4 className="text-xs font-bold text-foreground uppercase border-b border-border/60 pb-2">
              [TRANSMISSION_INFO]
            </h4>
            <div className="space-y-2">
              <div>
                <span className="text-primary font-bold block uppercase">[01_SPECIFICATIONS]</span>
                Provide mechanical bounds, materials (e.g., carbon fiber, PLA, alloys), tolerances, or database scaling requirements.
              </div>
              <div>
                <span className="text-primary font-bold block uppercase">[02_LATENCY_CLOCK]</span>
                Typical telemetric processing takes approximately 24 hours. Validated replies are transmitted directly to your contact email.
              </div>
              <div>
                <span className="text-primary font-bold block uppercase">[03_SPAM_MITIGATION]</span>
                Honeypot filters and active IP rate limiters guard this endpoint. Bot packets are discarded silently.
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact form box */}
        <div className="lg:col-span-7">
          <ContactForm services={serviceNames} />
        </div>
      </div>
    </Container>
  );
}
