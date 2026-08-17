'use client';

import React, { useState, useActionState, startTransition } from 'react';
import type { Skill, SkillCategory } from '@prisma/client';
import { SkillLevel, ContentStatus } from '@/lib/constants';

interface SkillWithCategory extends Skill {
  category: SkillCategory;
}

interface SkillManagerProps {
  skills: SkillWithCategory[];
  categories: SkillCategory[];
  saveAction: (prevState: any, formData: FormData) => Promise<{ error?: string; success?: boolean }>;
  deleteAction: (id: string) => Promise<{ error?: string; success?: boolean }>;
}

export default function SkillManager({ skills, categories, saveAction, deleteAction }: SkillManagerProps) {
  const [editingItem, setEditingItem] = useState<SkillWithCategory | null>(null);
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
        setMessage('Skill saved successfully.');
        setEditingItem(null);
        event.currentTarget.reset();
      } else if (res?.error) {
        setErrorMsg(res.error);
      }
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to soft-delete this skill? It will be archived and hidden from public views.')) {
      return;
    }
    setMessage(null);
    setErrorMsg(null);
    const res = await deleteAction(id);
    if (res?.success) {
      setMessage('Skill archived/soft-deleted successfully.');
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
          {editingItem ? 'Edit Skill' : 'Create Skill'}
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
            <label htmlFor="name" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Skill Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              defaultValue={editingItem?.name || ''}
              placeholder="e.g. AutoCAD"
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            />
          </div>

          <div>
            <label htmlFor="slug" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Slug Path (Optional)
            </label>
            <input
              id="slug"
              name="slug"
              type="text"
              defaultValue={editingItem?.slug || ''}
              placeholder="auto-generated-if-empty"
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            />
          </div>

          <div>
            <label htmlFor="categoryId" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Parent Category
            </label>
            <select
              id="categoryId"
              name="categoryId"
              required
              defaultValue={editingItem?.categoryId || ''}
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            >
              <option value="" disabled>Select a category...</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="level" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Expertise Level
              </label>
              <select
                id="level"
                name="level"
                defaultValue={editingItem?.level || SkillLevel.FAMILIAR}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              >
                {Object.values(SkillLevel).map((lvl) => (
                  <option key={lvl} value={lvl}>{lvl}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="yearsExperience" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Years Exp.
              </label>
              <input
                id="yearsExperience"
                name="yearsExperience"
                type="number"
                step="0.5"
                defaultValue={editingItem?.yearsExperience ?? ''}
                placeholder="2.5"
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="sortOrder" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Sort Weights
              </label>
              <input
                id="sortOrder"
                name="sortOrder"
                type="number"
                defaultValue={editingItem?.sortOrder ?? 0}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>

            <div>
              <label htmlFor="icon" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Icon Class/Slug
              </label>
              <input
                id="icon"
                name="icon"
                type="text"
                defaultValue={editingItem?.icon || ''}
                placeholder="icon-autocad"
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>
          </div>

          <div>
            <label htmlFor="description" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={2}
              defaultValue={editingItem?.description || ''}
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30 resize-y"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="status" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Publish Status
              </label>
              <select
                id="status"
                name="status"
                defaultValue={editingItem?.status || ContentStatus.DRAFT}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              >
                {Object.values(ContentStatus).map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="featured" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Highlight
              </label>
              <select
                id="featured"
                name="featured"
                defaultValue={editingItem?.featured ? 'true' : 'false'}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              >
                <option value="false">Standard</option>
                <option value="true">Featured (Home)</option>
              </select>
            </div>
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
              disabled={isPending || categories.length === 0}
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
          Registered Skills
        </h2>

        {skills.length === 0 ? (
          <div className="text-center py-8 text-slate-500">
            <p className="text-xs font-mono uppercase">Registry Empty</p>
            <p className="mt-1 text-[10px]">No skills added to database.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-900 text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                  <th className="py-2.5 px-3">Skill</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Level</th>
                  <th className="py-2.5 px-3 text-center">Exp.</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/50 text-xs">
                {skills.map((sk) => (
                  <tr key={sk.id} className="hover:bg-slate-800/10 transition-colors">
                    <td className="py-3 px-3">
                      <div className="font-semibold text-slate-200">{sk.name}</div>
                      <div className="font-mono text-[9px] text-slate-500">{sk.slug}</div>
                    </td>
                    <td className="py-3 px-3 text-slate-300">
                      {sk.category?.name || 'Unassigned'}
                    </td>
                    <td className="py-3 px-3 font-mono text-[10px] text-teal-400">
                      {sk.level}
                    </td>
                    <td className="py-3 px-3 font-mono text-[10px] text-center text-slate-400">
                      {sk.yearsExperience !== null ? `${sk.yearsExperience}y` : '-'}
                    </td>
                    <td className="py-3 px-3 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <span className={`rounded px-1.5 py-0.5 text-[8px] font-mono border ${
                          sk.status === ContentStatus.PUBLISHED
                            ? 'text-teal-400 border-teal-500/20 bg-teal-500/5'
                            : sk.status === ContentStatus.DRAFT
                            ? 'text-amber-500 border-amber-500/20 bg-amber-500/5'
                            : 'text-slate-500 border-slate-800 bg-slate-900'
                        }`}>
                          {sk.status}
                        </span>
                        {sk.featured && (
                          <span className="rounded bg-teal-500/10 border border-teal-500/20 px-1 py-0.2 text-[7px] font-mono text-teal-400 font-bold">
                            FEATURED
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-right space-x-2 whitespace-nowrap">
                      <button
                        onClick={() => setEditingItem(sk)}
                        className="rounded border border-slate-800 bg-[#0d1013] px-2.5 py-1 text-[10px] font-mono text-slate-400 hover:text-slate-200 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(sk.id)}
                        className="rounded border border-slate-800 bg-[#0d1013] px-2.5 py-1 text-[10px] font-mono text-red-400 hover:bg-red-950/10 hover:border-red-500/20 cursor-pointer"
                      >
                        Archive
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
