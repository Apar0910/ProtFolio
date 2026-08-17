import React from 'react';
import type { Education } from '@prisma/client';
import { SectionHeading } from './UIPrimitives';

interface EducationSectionProps {
  education: Education[];
}

export default function EducationSection({ education }: EducationSectionProps) {
  if (education.length === 0) return null; // Hide if empty

  const formatPeriod = (start: Date, end: Date | null): string => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short' };
    const startStr = new Date(start).toLocaleDateString(undefined, options);
    const endStr = end ? new Date(end).toLocaleDateString(undefined, options) : 'PRESENT';
    return `${startStr} — ${endStr}`;
  };

  return (
    <section id="education" className="py-16 border-b border-border/60 font-sans">
      <div className="space-y-10">
        <SectionHeading
          tag="Academic Index"
          title="Education &amp; Qualifications"
          description="Formal academic degrees, R&amp;D specializations, and structural dynamics coursework."
        />

        <div className="grid gap-6 sm:grid-cols-2 max-w-5xl">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="rounded-xl border border-border bg-surface/50 p-6 flex flex-col justify-between hover:border-primary/45 transition-all duration-300"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h4 className="text-xs font-bold text-foreground uppercase tracking-wide">
                      {edu.degree} in {edu.field}
                    </h4>
                    <span className="text-[10px] font-mono text-muted-foreground block mt-0.5">
                      {edu.institution}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-primary font-bold whitespace-nowrap bg-primary/5 border border-primary/20 px-2 py-0.5 rounded">
                    {formatPeriod(edu.startDate, edu.endDate)}
                  </span>
                </div>

                {edu.description && (
                  <p className="text-[11px] leading-relaxed text-muted-foreground">
                    {edu.description}
                  </p>
                )}
              </div>

              {edu.grade && (
                <div className="mt-4 pt-3 border-t border-border/40 font-mono text-[9px] text-muted-foreground/80 flex items-center gap-1.5 uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary/70"></span>
                  Grade Telemetry: <span className="text-foreground font-bold">{edu.grade}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
