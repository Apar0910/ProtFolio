import React from 'react';
import type { Certification } from '@prisma/client';
import { SectionHeading, Button } from './UIPrimitives';

interface CertificationsSectionProps {
  certifications: Certification[];
}

export default function CertificationsSection({ certifications }: CertificationsSectionProps) {
  if (certifications.length === 0) return null; // Hide if empty

  return (
    <section id="certifications" className="py-16 border-b border-border/60 font-sans">
      <div className="space-y-10">
        <SectionHeading
          tag="Verified Telemetry"
          title="Certifications &amp; Achievements"
          description="Technical credentials, design certifications, and R&amp;D achievements."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="rounded-xl border border-border bg-surface/50 p-6 flex flex-col justify-between hover:border-primary/45 transition-all duration-300 group"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 bg-primary rounded-full group-hover:scale-125 transition-transform"></span>
                  <h4 className="text-xs font-bold text-foreground uppercase tracking-wide">
                    {cert.name}
                  </h4>
                </div>
                
                <div className="font-mono text-[9px] text-muted-foreground uppercase space-y-0.5">
                  <div>Issuer: <span className="text-foreground">{cert.issuer}</span></div>
                  <div>Issued: <span className="text-foreground">
                    {new Date(cert.issueDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}
                  </span></div>
                  {cert.credentialId && (
                    <div className="truncate">ID: <span className="text-foreground font-mono">{cert.credentialId}</span></div>
                  )}
                </div>
              </div>

              {cert.credentialUrl && (
                <div className="mt-6 pt-4 border-t border-border/40 flex justify-end">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[9px] text-primary hover:text-primary/80 hover:underline uppercase"
                  >
                    <span>&gt;</span> VERIFY_RECORD
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
