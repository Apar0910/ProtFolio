'use client';

import React, { useState, useActionState, startTransition } from 'react';
import type { SocialLink } from '@prisma/client';
import { SocialPlatform } from '@/lib/constants';

interface SocialLinkManagerProps {
  socialLinks: SocialLink[];
  saveAction: (prevState: any, formData: FormData) => Promise<{ error?: string; success?: boolean }>;
  deleteAction: (id: string) => Promise<{ error?: string; success?: boolean }>;
}

export default function SocialLinkManager({ socialLinks, saveAction, deleteAction }: SocialLinkManagerProps) {
  const [editingItem, setEditingItem] = useState<SocialLink | null>(null);
  const [state, formAction, isPending] = useActionState(saveAction, null);
  const [message, setMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    setErrorMsg(null);
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      const res = await saveAction(null, formData);
      if (res?.success) {
        setMessage('Social link saved successfully.');
        setEditingItem(null);
        event.currentTarget.reset();
      } else if (res?.error) {
        setErrorMsg(res.error);
      }
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this social link?')) {
      return;
    }
    setMessage(null);
    setErrorMsg(null);
    const res = await deleteAction(id);
    if (res?.success) {
      setMessage('Social link deleted successfully.');
      if (editingItem?.id === id) setEditingItem(null);
    } else if (res?.error) {
      setErrorMsg(res.error);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3 font-sans selection:bg-teal-500/20 selection:text-teal-300">
      {/* Editor Column */}
      <div className="rounded-xl border border-slate-800 bg-[#12161a] p-6 shadow-md h-fit">
        <h2 className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase mb-4 pb-2 border-b border-slate-900">
          {editingItem ? 'Edit Link' : 'Create Link'}
        </h2>

        <form onSubmit={handleSubmit} key={editingItem?.id || 'new'} className="space-y-4">
          {editingItem && <input type="hidden" name="id" value={editingItem.id} />}

          {/* Messages */}
          {(state?.error || errorMsg) && (
            <div role="alert" className="rounded-lg border border-red-500/20 bg-red-950/20 px-3 py-2 text-[11px] font-mono text-red-400">
              <span className="font-bold mr-1">[ERR]</span> {errorMsg || state?.error}
            </div>
          )}
          {message && (
            <div role="alert" className="rounded-lg border border-emerald-500/20 bg-emerald-950/20 px-3 py-2 text-[11px] font-mono text-emerald-400">
              <span className="font-bold mr-1">[OK]</span> {message}
            </div>
          )}

          <div>
            <label htmlFor="platform" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Platform Type
            </label>
            <select
              id="platform"
              name="platform"
              defaultValue={editingItem?.platform || SocialPlatform.LINKEDIN}
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            >
              {Object.values(SocialPlatform).map((plat) => (
                <option key={plat} value={plat}>{plat}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="url" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              URL Link
            </label>
            <input
              id="url"
              name="url"
              type="text"
              required
              defaultValue={editingItem?.url || ''}
              placeholder="https://linkedin.com/in/..."
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            />
          </div>

          <div>
            <label htmlFor="username" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Username Handle
            </label>
            <input
              id="username"
              name="username"
              type="text"
              defaultValue={editingItem?.username || ''}
              placeholder="e.g. aparswaroop"
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="displayOrder" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Display Order
              </label>
              <input
                id="displayOrder"
                name="displayOrder"
                type="number"
                defaultValue={editingItem?.displayOrder ?? 0}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>

            <div>
              <label htmlFor="icon" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Custom Icon Slug
              </label>
              <input
                id="icon"
                name="icon"
                type="text"
                defaultValue={editingItem?.icon || ''}
                placeholder="social-linkedin"
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>
          </div>

          <div>
            <label htmlFor="enabled" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Link Status
            </label>
            <select
              id="enabled"
              name="enabled"
              defaultValue={editingItem?.enabled ? 'true' : 'false'}
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            >
              <option value="true">Enabled (Active)</option>
              <option value="false">Disabled (Hidden)</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            {editingItem && (
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="rounded-lg border border-slate-800 bg-[#0d1013] px-4 py-2 text-xs font-mono tracking-wider text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={isPending}
              className="rounded-lg bg-teal-500 hover:bg-teal-400 disabled:opacity-50 px-4 py-2 text-xs font-mono font-semibold tracking-wider text-slate-900 uppercase transition-colors cursor-pointer"
            >
              {isPending ? 'Saving...' : editingItem ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>

      {/* Listing Column */}
      <div className="lg:col-span-2 rounded-xl border border-slate-800 bg-[#12161a] p-6 shadow-md">
        <h2 className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase mb-4 pb-2 border-b border-slate-900">
          Social Links Index
        </h2>

        {socialLinks.length === 0 ? (
          <div className="text-center py-8 text-slate-500">
            <p className="text-xs font-mono uppercase">Index Empty</p>
            <p className="mt-1 text-[10px]">No links configured yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-900 text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                  <th className="py-2.5 px-3">Platform</th>
                  <th className="py-2.5 px-3">URL</th>
                  <th className="py-2.5 px-3">Username</th>
                  <th className="py-2.5 px-3 text-center">Display Order</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/50 text-xs">
                {socialLinks.map((link) => (
                  <tr key={link.id} className="hover:bg-slate-800/10 transition-colors">
                    <td className="py-3 px-3 font-semibold text-slate-200">
                      {link.platform}
                    </td>
                    <td className="py-3 px-3 font-mono text-[10px] text-slate-400">
                      {link.url}
                    </td>
                    <td className="py-3 px-3 text-slate-300">
                      {link.username || '-'}
                    </td>
                    <td className="py-3 px-3 font-mono text-[10px] text-center text-slate-400">
                      {link.displayOrder}
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span className={`rounded px-1.5 py-0.5 text-[8px] font-mono border ${
                        link.enabled
                          ? 'text-teal-400 border-teal-500/20 bg-teal-500/5'
                          : 'text-slate-500 border-slate-800 bg-slate-900'
                      }`}>
                        {link.enabled ? 'ACTIVE' : 'DISABLED'}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right space-x-2 whitespace-nowrap">
                      <button
                        onClick={() => setEditingItem(link)}
                        className="rounded border border-slate-800 bg-[#0d1013] px-2.5 py-1 text-[10px] font-mono text-slate-400 hover:text-slate-200 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(link.id)}
                        className="rounded border border-slate-800 bg-[#0d1013] px-2.5 py-1 text-[10px] font-mono text-red-400 hover:bg-red-950/10 hover:border-red-500/20 cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
