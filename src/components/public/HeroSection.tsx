import React from 'react';
import Link from 'next/link';
import type { Profile } from '@prisma/client';
import { Button, Badge } from './UIPrimitives';

interface HeroSectionProps {
  profile: Profile | null;
}

export default function HeroSection({ profile }: HeroSectionProps) {
  const name = profile?.name || 'Apar Swaroop';
  const headline = profile?.headline || 'Mechanical Engineer & Full-Stack Developer';
  const heroStatement = profile?.heroStatement || 'Engineering tangible solutions through code and metal.';
  const location = profile?.location || 'New Delhi, India';

  return (
    <section className="relative overflow-hidden border-b border-border/60 py-16 md:py-24 lg:py-32 font-sans">
      <div className="grid gap-12 lg:grid-cols-12 items-center">
        {/* Text Left (7 cols) */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <div className="flex justify-center lg:justify-start">
            <Badge variant="primary">[AURONEX_CORE_INITIATED]</Badge>
          </div>

          <div className="space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight uppercase text-foreground leading-none">
              {name}
            </h1>
            <p className="text-xs sm:text-sm font-mono tracking-widest text-primary font-bold uppercase">
              {headline}
            </p>
          </div>

          <p className="max-w-xl mx-auto lg:mx-0 text-xs sm:text-sm leading-relaxed text-muted-foreground">
            {heroStatement}
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4">
            <Link href="#projects">
              <Button variant="primary" size="md">
                [LOAD_PROJECTS]
              </Button>
            </Link>
            <Link href="#contact">
              <Button variant="tech" size="md">
                [INITIATE_COMMS]
              </Button>
            </Link>
          </div>

          {/* Metadata telemetry tags */}
          <div className="pt-4 border-t border-border/40 max-w-lg mx-auto lg:mx-0 grid grid-cols-2 sm:grid-cols-3 gap-4 font-mono text-[9px] text-muted-foreground uppercase">
            <div>
              <span className="text-muted-foreground/60 block">Location Node:</span>
              <span className="text-foreground">{location}</span>
            </div>
            <div>
              <span className="text-muted-foreground/60 block">System Mode:</span>
              <span className="text-success">Active R&amp;D</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-muted-foreground/60 block">Baud Registry:</span>
              <span className="text-foreground">115200 bps</span>
            </div>
          </div>
        </div>

        {/* Technical Vector Graphics Right (5 cols) */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-lg border border-border/80 bg-surface/30 flex items-center justify-center p-6 overflow-hidden">
            {/* Fine coordinate guidelines */}
            <div className="absolute inset-0 tech-grid opacity-30 pointer-events-none" />
            <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-primary/20 pointer-events-none" />
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-primary/20 pointer-events-none" />

            {/* Rotating orbits */}
            <div className="absolute w-52 h-52 rounded-full border border-dashed border-border/80 animate-[spin_60s_linear_infinite]" />
            <div className="absolute w-40 h-40 rounded-full border border-primary/20 animate-[spin_20s_linear_infinite_reverse]" />
            <div className="absolute w-24 h-24 rounded-full border border-dashed border-secondary/30 animate-[spin_10s_linear_infinite]" />

            {/* Center target cursor */}
            <div className="relative w-8 h-8 flex items-center justify-center font-mono text-[8px] text-primary">
              <span className="absolute h-1.5 w-1.5 rounded-full bg-primary"></span>
              <span className="absolute top-0 w-2 h-[1px] bg-primary"></span>
              <span className="absolute bottom-0 w-2 h-[1px] bg-primary"></span>
              <span className="absolute left-0 w-[1px] h-2 bg-primary"></span>
              <span className="absolute right-0 w-[1px] h-2 bg-primary"></span>
            </div>

            {/* Simulated technical details */}
            <div className="absolute bottom-4 left-4 font-mono text-[8px] text-muted-foreground/60 uppercase space-y-0.5 animate-pulse">
              <div>Telemetry Node: AX-88</div>
              <div>Pitch: 12.45°</div>
            </div>
            <div className="absolute top-4 right-4 font-mono text-[8px] text-muted-foreground/60 uppercase space-y-0.5 text-right animate-pulse">
              <div>Scale: 1:100</div>
              <div>System: OK</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
