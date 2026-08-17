'use client';

import React, { useState, useActionState, startTransition } from 'react';
import type { Education } from '@prisma/client';

interface EducationManagerProps {
  education: Education[];
  saveAction: (prevState: any, formData: FormData) => Promise<{ error?: string; success?: boolean }>;
  deleteAction: (id: string) => Promise<{ error?: string; success?: boolean }>;
}

export default function EducationManager({ education, saveAction, deleteAction }: EducationManagerProps) {
  const [editingItem, setEditingItem] = useState<Education | null>(null);
  const [state, formAction, isPending] = useActionState(saveAction, null);
  const [message, setMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleEditClick = (item: Education) => {
    setEditingItem(item);
    setMessage(null);
    setErrorMsg(null);
  };

  const handleCreateClick = () => {
    setEditingItem(null);
    setMessage(null);
    setErrorMsg(null);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    setErrorMsg(null);
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      const res = await saveAction(null, formData);
      if (res?.success) {
        setMessage('Education record saved successfully.');
        setEditingItem(null);
        event.currentTarget.reset();
      } else if (res?.error) {
        setErrorMsg(res.error);
      }
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this education log? This action is irreversible.')) {
      return;
    }
    setMessage(null);
    setErrorMsg(null);
    const res = await deleteAction(id);
    if (res?.success) {
      setMessage('Education record deleted successfully.');
      if (editingItem?.id === id) setEditingItem(null);
    } else if (res?.error) {
      setErrorMsg(res.error);
    }
  };

  const formatDateString = (dateVal: Date | null | undefined): string => {
    if (!dateVal) return '';
    const d = new Date(dateVal);
    const month = String(d.getUTCMonth() + 1).padStart(2, '0');
    const day = String(d.getUTCDate()).padStart(2, '0');
    return `${d.getUTCFullYear()}-${month}-${day}`;
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3 font-sans selection:bg-teal-500/20 selection:text-teal-300">
      {/* Editor Column */}
      <div className="rounded-xl border border-slate-800 bg-[#12161a] p-6 shadow-md h-fit">
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-900">
          <h2 className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase">
            {editingItem ? 'Edit Education' : 'Log Education'}
          </h2>
          {editingItem && (
            <button
              onClick={handleCreateClick}
              className="text-[10px] font-mono text-teal-400 hover:text-teal-300 cursor-pointer"
            >
              [Create New]
            </button>
          )}
        </div>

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
            <label htmlFor="institution" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Institution
            </label>
            <input
              id="institution"
              name="institution"
              type="text"
              required
              defaultValue={editingItem?.institution || ''}
              placeholder="e.g. Delhi Technological University"
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            />
          </div>

          <div>
            <label htmlFor="degree" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Degree Title
            </label>
            <input
              id="degree"
              name="degree"
              type="text"
              required
              defaultValue={editingItem?.degree || ''}
              placeholder="e.g. Bachelor of Technology"
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            />
          </div>

          <div>
            <label htmlFor="field" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Field of Study
            </label>
            <input
              id="field"
              name="field"
              type="text"
              required
              defaultValue={editingItem?.field || ''}
              placeholder="e.g. Mechanical Engineering"
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="startDate" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Start Date
              </label>
              <input
                id="startDate"
                name="startDate"
                type="date"
                required
                defaultValue={editingItem ? formatDateString(editingItem.startDate) : ''}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>

            <div>
              <label htmlFor="endDate" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                End Date (Optional)
              </label>
              <input
                id="endDate"
                name="endDate"
                type="date"
                defaultValue={editingItem ? formatDateString(editingItem.endDate) : ''}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>
          </div>

          <div>
            <label htmlFor="grade" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Grade / CGPA
            </label>
            <input
              id="grade"
              name="grade"
              type="text"
              defaultValue={editingItem?.grade || ''}
              placeholder="e.g. 8.7/10 or First Class"
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              defaultValue={editingItem?.description || ''}
              placeholder="Thesis scope, societies, or modules..."
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30 resize-y"
            />
          </div>

          <div>
            <label htmlFor="published" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Publish Visibility
            </label>
            <select
              id="published"
              name="published"
              defaultValue={editingItem?.published ? 'true' : 'false'}
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            >
              <option value="true">Visible (Public)</option>
              <option value="false">Hidden (DRAFT)</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            {editingItem && (
              <button
                type="button"
                onClick={handleCreateClick}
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
          Education History
        </h2>

        {education.length === 0 ? (
          <div className="text-center py-8 text-slate-500">
            <p className="text-xs font-mono uppercase">History Empty</p>
            <p className="mt-1 text-[10px]">No education logs found.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="group relative rounded-lg border border-slate-900 bg-[#0d1013] p-4 hover:border-slate-800 transition-colors"
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-200 group-hover:text-teal-400 transition-colors">
                      {edu.degree} in {edu.field}
                    </h3>
                    <div className="text-xs font-mono text-slate-400 mt-0.5">
                      {edu.institution} {edu.grade && `• Grade: ${edu.grade}`}
                    </div>
                    <div className="text-[10px] font-mono text-slate-500 mt-1">
                      {formatDateString(edu.startDate)} to {edu.endDate ? formatDateString(edu.endDate) : 'Present'}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditClick(edu)}
                        className="rounded border border-slate-800 bg-[#12161a] px-2 py-1 text-[9px] font-mono text-slate-400 hover:text-slate-200 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(edu.id)}
                        className="rounded border border-slate-800 bg-[#12161a] px-2 py-1 text-[9px] font-mono text-red-400 hover:bg-red-950/10 hover:border-red-500/20 cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>

                    <span className={`rounded px-1.5 py-0.5 text-[8px] font-mono border ${
                      edu.published
                        ? 'text-teal-400 border-teal-500/20 bg-teal-500/5'
                        : 'text-slate-500 border-slate-800 bg-slate-900'
                    }`}>
                      {edu.published ? 'PUBLIC' : 'HIDDEN'}
                    </span>
                  </div>
                </div>

                {edu.description && (
                  <p className="mt-3 text-xs leading-relaxed text-slate-400">
                    {edu.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
