'use client';

import React, { useActionState, useRef, useEffect } from 'react';
import { submitContactForm, FormState } from './actions';
import { Button } from '@/components/public/UIPrimitives';

interface ContactFormProps {
  services: string[];
}

const initialState: FormState = {};

export default function ContactForm({ services }: ContactFormProps) {
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  // Clear form inputs on successful submission
  useEffect(() => {
    if (state?.success && formRef.current) {
      formRef.current.reset();
    }
  }, [state]);

  return (
    <div className="w-full max-w-xl mx-auto font-sans text-foreground">
      {/* Decorative Grid Frame */}
      <div className="relative rounded-2xl border border-border bg-surface px-6 py-8 sm:p-10 shadow-xl backdrop-blur-xl">
        
        {/* Connection Telemetry Label */}
        <div className="mb-6 flex justify-between items-center border-b border-border/60 pb-3 font-mono text-[9px] text-muted-foreground uppercase tracking-widest">
          <span>TX MODULE: CONTACT_FORM</span>
          <span className="text-primary animate-pulse">[READY_TO_TRANSMIT]</span>
        </div>

        {/* Form Messages */}
        {state?.success && (
          <div role="alert" className="rounded-lg border border-success/20 bg-success/5 px-4 py-3 text-xs font-mono text-success mb-6 transition-all duration-300">
            <span className="font-bold uppercase mr-1.5">[SUCCESS]</span> 
            Transmission completed successfully. Submission recorded in admin database.
          </div>
        )}

        {state?.error && (
          <div role="alert" className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3 text-xs font-mono text-destructive mb-6 transition-all duration-300">
            <span className="font-bold uppercase mr-1.5">[ERR]</span> 
            {state.error}
          </div>
        )}

        {/* Submission Form */}
        <form ref={formRef} action={formAction} className="space-y-5">
          {/* Honeypot field (hidden from screen reader and screen) */}
          <div className="absolute top-0 left-0 w-0 h-0 opacity-0 overflow-hidden pointer-events-none" aria-hidden="true">
            <label htmlFor="website">Website Address (Leave Blank)</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Name field */}
            <div>
              <label htmlFor="name" className="block text-[10px] font-mono tracking-wider text-muted-foreground uppercase mb-1.5">
                Full Name <span className="text-primary">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Apar Swaroop"
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-xs text-foreground placeholder-muted-foreground/40 transition-colors focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30"
              />
              {state?.errors?.name && (
                <p className="mt-1 text-[9px] font-mono text-destructive uppercase">{state.errors.name[0]}</p>
              )}
            </div>

            {/* Email field */}
            <div>
              <label htmlFor="email" className="block text-[10px] font-mono tracking-wider text-muted-foreground uppercase mb-1.5">
                Email Address <span className="text-primary">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="apar.swaroop@example.com"
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-xs text-foreground placeholder-muted-foreground/40 transition-colors focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30"
              />
              {state?.errors?.email && (
                <p className="mt-1 text-[9px] font-mono text-destructive uppercase">{state.errors.email[0]}</p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Phone (optional) */}
            <div>
              <label htmlFor="phone" className="block text-[10px] font-mono tracking-wider text-muted-foreground uppercase mb-1.5">
                Phone Number (Optional)
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-xs text-foreground placeholder-muted-foreground/40 transition-colors focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30"
              />
              {state?.errors?.phone && (
                <p className="mt-1 text-[9px] font-mono text-destructive uppercase">{state.errors.phone[0]}</p>
              )}
            </div>

            {/* Company (optional) */}
            <div>
              <label htmlFor="company" className="block text-[10px] font-mono tracking-wider text-muted-foreground uppercase mb-1.5">
                Organization / Company (Optional)
              </label>
              <input
                id="company"
                name="company"
                type="text"
                placeholder="Engineering Lab"
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-xs text-foreground placeholder-muted-foreground/40 transition-colors focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30"
              />
              {state?.errors?.company && (
                <p className="mt-1 text-[9px] font-mono text-destructive uppercase">{state.errors.company[0]}</p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Subject */}
            <div>
              <label htmlFor="subject" className="block text-[10px] font-mono tracking-wider text-muted-foreground uppercase mb-1.5">
                Subject <span className="text-primary">*</span>
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                placeholder="R&D Project Proposal"
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-xs text-foreground placeholder-muted-foreground/40 transition-colors focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30"
              />
              {state?.errors?.subject && (
                <p className="mt-1 text-[9px] font-mono text-destructive uppercase">{state.errors.subject[0]}</p>
              )}
            </div>

            {/* Service interest dropdown */}
            <div>
              <label htmlFor="service" className="block text-[10px] font-mono tracking-wider text-muted-foreground uppercase mb-1.5">
                Service Interest (Optional)
              </label>
              <select
                id="service"
                name="service"
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-xs text-foreground placeholder-muted-foreground/40 transition-colors focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30"
              >
                <option value="">-- Select Service Scope --</option>
                {services.map((svc) => (
                  <option key={svc} value={svc}>{svc}</option>
                ))}
              </select>
              {state?.errors?.service && (
                <p className="mt-1 text-[9px] font-mono text-destructive uppercase">{state.errors.service[0]}</p>
              )}
            </div>
          </div>

          {/* Message block */}
          <div>
            <label htmlFor="message" className="block text-[10px] font-mono tracking-wider text-muted-foreground uppercase mb-1.5">
              Transmission Message <span className="text-primary">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Describe your design specifications, requirements, tolerances, or software application guidelines..."
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-xs text-foreground placeholder-muted-foreground/40 transition-colors focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30 resize-y min-h-[100px]"
            />
            {state?.errors?.message && (
              <p className="mt-1 text-[9px] font-mono text-destructive uppercase">{state.errors.message[0]}</p>
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <Button
              type="submit"
              disabled={isPending}
              variant="primary"
              className="relative w-full overflow-hidden text-xs py-3"
            >
              {isPending ? '[TRANSMITTING...]' : '[TRANSMIT_MESSAGE]'}
            </Button>
          </div>
        </form>

        <div className="mt-6 border-t border-border/40 pt-4 text-center font-mono text-[8px] text-muted-foreground/60 uppercase">
          Transmission delay ~24hr &bull; Encryption enabled
        </div>
      </div>
    </div>
  );
}
