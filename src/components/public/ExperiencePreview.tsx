import React from 'react';
import type { Experience } from '@prisma/client';
import { SectionHeading } from './UIPrimitives';

interface ExperiencePreviewProps {
  experiences: Experience[];
}

export default function ExperiencePreview({ experiences }: ExperiencePreviewProps) {
  if (experiences.length === 0) return null; // Hide if empty

  const formatPeriod = (start: Date, end: Date | null, current: boolean): string => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short' };
    const startStr = new Date(start).toLocaleDateString(undefined, options);
    const endStr = current ? 'PRESENT' : end ? new Date(end).toLocaleDateString(undefined, options) : '';
    return `${startStr} — ${endStr}`;
  };

  return (
    <section id="experience" className="py-16 border-b border-border/60 font-sans">
      <div className="space-y-10">
        <SectionHeading
          tag="Career Index"
          title="Professional Experience"
          description="Industrial work record, structural drafting milestones, and software system releases."
        />

        <div className="relative border-l border-border pl-6 space-y-8 max-w-3xl ml-2">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative space-y-2">
              {/* Timeline dot */}
              <span className="absolute -left-[31px] top-1.5 h-2 w-2 rounded-full bg-primary border-4 border-background box-content"></span>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                <div>
                  <h4 className="text-xs font-bold text-foreground uppercase tracking-wide">
                    {exp.position}
                  </h4>
                  <span className="text-[10px] font-mono text-muted-foreground">
                    {exp.organization} {exp.location && `• ${exp.location}`}
                  </span>
                </div>
                <div className="font-mono text-[9px] text-primary font-bold whitespace-nowrap">
                  {formatPeriod(exp.startDate, exp.endDate, exp.current)}
                </div>
              </div>

              <p className="text-[11px] leading-relaxed text-muted-foreground">
                {exp.description}
              </p>

              {exp.responsibilities && (
                <div className="text-[10px] text-muted-foreground/80 font-mono pl-3 border-l border-border/50 space-y-1 mt-2">
                  {exp.responsibilities.split('\n').map((line, idx) => (
                    <div key={idx}>{line}</div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
