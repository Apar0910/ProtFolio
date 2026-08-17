import React from 'react';
import type { LabEntry, Technology } from '@prisma/client';
import { SectionHeading, Button, Badge } from './UIPrimitives';
import Link from 'next/link';

interface LabEntryWithRelations extends LabEntry {
  technologies: Technology[];
}

interface LabPreviewProps {
  entries: LabEntryWithRelations[];
}

export default function LabPreview({ entries }: LabPreviewProps) {
  if (entries.length === 0) return null; // Hide section gracefully

  return (
    <section id="lab" className="py-16 border-b border-border/60 font-sans">
      <div className="space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <SectionHeading
            tag="R&amp;D Sandbox"
            title="Engineering Lab"
            description="Active experiments, rapid physical prototyping runs, systems research drafts, and hardware explorations."
          />
          <Link href="#lab" className="self-start sm:self-auto">
            <Button variant="tech" size="sm">
              [EXPLORE_LAB_ARCHIVE]
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry) => (
            <div
              key={entry.id}
              className="group rounded-xl border border-border bg-surface/50 p-5 shadow-sm hover:border-primary/40 transition-colors flex flex-col justify-between h-56"
            >
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Badge variant="outline">{entry.type.toLowerCase()}</Badge>
                  <span className="font-mono text-[9px] text-muted-foreground/60">
                    {new Date(entry.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}
                  </span>
                </div>
                <h3 className="text-xs font-bold text-foreground uppercase tracking-wide group-hover:text-primary transition-colors">
                  {entry.title}
                </h3>
                <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-3">
                  {entry.description}
                </p>
              </div>

              {/* Tech indicators */}
              <div className="border-t border-border/40 pt-3 flex items-center justify-between font-mono text-[9px]">
                <div className="flex gap-1.5 truncate mr-4">
                  {entry.technologies.slice(0, 3).map((tech) => (
                    <span key={tech.id} className="text-muted-foreground/60 uppercase">
                      #{tech.name.replace(/\s+/g, '').toLowerCase()}
                    </span>
                  ))}
                </div>
                <span className="text-primary font-bold group-hover:underline whitespace-nowrap">
                  &gt; VIEW_LOG
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
