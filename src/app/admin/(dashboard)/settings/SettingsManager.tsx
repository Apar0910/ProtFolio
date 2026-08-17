'use client';

import React, { useActionState, startTransition } from 'react';
import type { SiteSettings } from '@prisma/client';

interface SettingsManagerProps {
  settings: SiteSettings | null;
  saveAction: (prevState: any, formData: FormData) => Promise<{ error?: string; success?: boolean }>;
}

export default function SettingsManager({ settings, saveAction }: SettingsManagerProps) {
  const [state, formAction, isPending] = useActionState(saveAction, null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => {
      formAction(formData);
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 font-sans selection:bg-teal-500/20 selection:text-teal-300">
      {/* State Feedback */}
      {state?.error && (
        <div role="alert" className="rounded-lg border border-red-500/20 bg-red-950/20 px-4 py-3 text-xs font-mono text-red-400">
          <span className="font-bold uppercase mr-1">[ERR]</span> {state.error}
        </div>
      )}
      {state?.success && (
        <div role="alert" className="rounded-lg border border-emerald-500/20 bg-emerald-950/20 px-4 py-3 text-xs font-mono text-emerald-400">
          <span className="font-bold uppercase mr-1">[OK]</span> Site configurations updated successfully.
        </div>
      )}

      {/* Grid: Name & Tagline */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="siteName" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
            Site Title Name
          </label>
          <input
            id="siteName"
            name="siteName"
            type="text"
            required
            defaultValue={settings?.siteName || 'AuRoneX'}
            placeholder="AuRoneX"
            className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3 text-sm text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
          />
        </div>

        <div>
          <label htmlFor="tagline" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
            Global Tagline
          </label>
          <input
            id="tagline"
            name="tagline"
            type="text"
            defaultValue={settings?.tagline || ''}
            placeholder="Aerospace Portfolio System"
            className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3 text-sm text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
          />
        </div>
      </div>

      {/* Assets details */}
      <div className="grid gap-6 sm:grid-cols-3">
        <div>
          <label htmlFor="logo" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
            Logo URL Path
          </label>
          <input
            id="logo"
            name="logo"
            type="text"
            defaultValue={settings?.logo || ''}
            placeholder="/images/logo.png"
            className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3 text-sm text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
          />
        </div>

        <div>
          <label htmlFor="favicon" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
            Favicon URL Path
          </label>
          <input
            id="favicon"
            name="favicon"
            type="text"
            defaultValue={settings?.favicon || ''}
            placeholder="/favicon.ico"
            className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3 text-sm text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
          />
        </div>

        <div>
          <label htmlFor="socialPreviewImage" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
            Social Preview Image (OG)
          </label>
          <input
            id="socialPreviewImage"
            name="socialPreviewImage"
            type="text"
            defaultValue={settings?.socialPreviewImage || ''}
            placeholder="https://verify.domain.com/preview.jpg"
            className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3 text-sm text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contactEmail" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
            Primary Notification Email
          </label>
          <input
            id="contactEmail"
            name="contactEmail"
            type="email"
            defaultValue={settings?.contactEmail || ''}
            placeholder="admin@auronex.com"
            className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3 text-sm text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
          />
        </div>

        <div>
          <label htmlFor="maintenanceMode" className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">
            System Maintenance Mode
          </label>
          <select
            id="maintenanceMode"
            name="maintenanceMode"
            defaultValue={settings?.maintenanceMode ? 'true' : 'false'}
            className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-3.5 text-sm text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
          >
            <option value="false">Live (Offline mode disabled)</option>
            <option value="true">Under Maintenance (Offline landing active)</option>
          </select>
        </div>
      </div>

      {/* Submit */}
      <div className="flex justify-end pt-4">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-teal-500 hover:bg-teal-400 disabled:opacity-50 px-6 py-2.5 text-xs font-mono font-semibold tracking-wider text-slate-900 uppercase transition-colors cursor-pointer"
        >
          {isPending ? 'Saving Configurations...' : 'Save Settings'}
        </button>
      </div>
    </form>
  );
}
