'use client';

import React, { useActionState, startTransition } from 'react';
import type { Profile } from '@prisma/client';

interface ProfileFormProps {
  profile: Profile | null;
  saveAction: (prevState: any, formData: FormData) => Promise<{ error?: string; success?: boolean }>;
}

export default function ProfileForm({ profile, saveAction }: ProfileFormProps) {
  const [state, formAction, isPending] = useActionState(saveAction, null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => {
      formAction(formData);
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* State Feedback */}
      {state?.error && (
        <div role="alert" className="rounded-lg border border-red-500/20 bg-red-950/20 px-4 py-3 text-xs font-mono text-red-400">
          <span className="font-bold uppercase mr-1">[ERR]</span> {state.error}
        </div>
      )}
      {state?.success && (
        <div role="alert" className="rounded-lg border border-emerald-500/20 bg-emerald-950/20 px-4 py-3 text-xs font-mono text-emerald-400">
          <span className="font-bold uppercase mr-1">[OK]</span> Profile details updated successfully.
        </div>
      )}

      {/* Grid: Name & Email */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            defaultValue={profile?.name || ''}
            placeholder="Apar Swaroop"
            className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3 text-sm text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
          />
        </div>

        <div>
          <label htmlFor="contactEmail" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
            Contact Email
          </label>
          <input
            id="contactEmail"
            name="contactEmail"
            type="email"
            required
            defaultValue={profile?.contactEmail || ''}
            placeholder="email@domain.com"
            className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3 text-sm text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
          />
        </div>
      </div>

      {/* Headline */}
      <div>
        <label htmlFor="headline" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
          Headline
        </label>
        <input
          id="headline"
          name="headline"
          type="text"
          required
          defaultValue={profile?.headline || ''}
          placeholder="Mechanical Engineer & Full Stack Developer"
          className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3 text-sm text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
        />
      </div>

      {/* Hero Statement */}
      <div>
        <label htmlFor="heroStatement" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
          Hero Tagline Statement
        </label>
        <textarea
          id="heroStatement"
          name="heroStatement"
          required
          rows={2}
          defaultValue={profile?.heroStatement || ''}
          placeholder="A brief high-impact summary displayed on the main landing screen."
          className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3 text-sm text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30 resize-y"
        />
      </div>

      {/* bios */}
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="shortBio" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
            Short Bio
          </label>
          <textarea
            id="shortBio"
            name="shortBio"
            required
            rows={4}
            defaultValue={profile?.shortBio || ''}
            placeholder="Brief bio used for cards or small profile summaries."
            className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3 text-sm text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30 resize-y"
          />
        </div>

        <div>
          <label htmlFor="longBio" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
            Long Bio
          </label>
          <textarea
            id="longBio"
            name="longBio"
            required
            rows={4}
            defaultValue={profile?.longBio || ''}
            placeholder="Comprehensive description for the main About page."
            className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3 text-sm text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30 resize-y"
          />
        </div>
      </div>

      {/* Details: location, availability, image, resume */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="location" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
            Location
          </label>
          <input
            id="location"
            name="location"
            type="text"
            required
            defaultValue={profile?.location || ''}
            placeholder="New Delhi, India"
            className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3 text-sm text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
          />
        </div>

        <div>
          <label htmlFor="availability" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
            Availability Status
          </label>
          <input
            id="availability"
            name="availability"
            type="text"
            defaultValue={profile?.availability || ''}
            placeholder="Available for Freelance"
            className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3 text-sm text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
          />
        </div>

        <div>
          <label htmlFor="profileImage" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
            Profile Image URL
          </label>
          <input
            id="profileImage"
            name="profileImage"
            type="text"
            defaultValue={profile?.profileImage || ''}
            placeholder="https://domain/image.jpg"
            className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3 text-sm text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
          />
        </div>

        <div>
          <label htmlFor="resume" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
            Resume URL (PDF)
          </label>
          <input
            id="resume"
            name="resume"
            type="text"
            defaultValue={profile?.resume || ''}
            placeholder="https://domain/resume.pdf"
            className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3 text-sm text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
          />
        </div>
      </div>

      {/* Submit */}
      <div className="flex justify-end pt-4">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-teal-500 hover:bg-teal-400 disabled:opacity-50 px-6 py-2.5 text-xs font-mono font-semibold tracking-wider text-slate-900 uppercase transition-colors cursor-pointer"
        >
          {isPending ? 'Saving Settings...' : 'Save Settings'}
        </button>
      </div>
    </form>
  );
}
