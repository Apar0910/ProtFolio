'use client';

import React, { useState, useActionState, startTransition } from 'react';
import type { Experience, Skill, ExperienceSkill } from '@prisma/client';
import { ContentStatus } from '@/lib/constants';

interface ExperienceWithSkills extends Experience {
  skills: ExperienceSkill[];
}

interface ExperienceManagerProps {
  experiences: ExperienceWithSkills[];
  skills: Skill[];
  saveAction: (prevState: any, formData: FormData) => Promise<{ error?: string; success?: boolean }>;
  deleteAction: (id: string) => Promise<{ error?: string; success?: boolean }>;
}

export default function ExperienceManager({ experiences, skills, saveAction, deleteAction }: ExperienceManagerProps) {
  const [editingItem, setEditingItem] = useState<ExperienceWithSkills | null>(null);
  const [isCurrent, setIsCurrent] = useState<boolean>(false);
  const [state, formAction, isPending] = useActionState(saveAction, null);
  const [message, setMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleEditClick = (item: ExperienceWithSkills) => {
    setEditingItem(item);
    setIsCurrent(item.current);
    setMessage(null);
    setErrorMsg(null);
  };

  const handleCreateClick = () => {
    setEditingItem(null);
    setIsCurrent(false);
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
        setMessage('Experience saved successfully.');
        setEditingItem(null);
        setIsCurrent(false);
        event.currentTarget.reset();
      } else if (res?.error) {
        setErrorMsg(res.error);
      }
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to soft-delete this experience item? It will be archived.')) {
      return;
    }
    setMessage(null);
    setErrorMsg(null);
    const res = await deleteAction(id);
    if (res?.success) {
      setMessage('Experience archived/soft-deleted successfully.');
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
      {/* Editor Column (1/3) */}
      <div className="rounded-xl border border-slate-800 bg-[#12161a] p-6 shadow-md h-fit">
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-900">
          <h2 className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase">
            {editingItem ? 'Edit Experience' : 'Log Experience'}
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

          {/* Feedback */}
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
            <label htmlFor="organization" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Organization
            </label>
            <input
              id="organization"
              name="organization"
              type="text"
              required
              defaultValue={editingItem?.organization || ''}
              placeholder="e.g. SpaceX"
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            />
          </div>

          <div>
            <label htmlFor="position" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Position
            </label>
            <input
              id="position"
              name="position"
              type="text"
              required
              defaultValue={editingItem?.position || ''}
              placeholder="e.g. Senior Propulsion Engineer"
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            />
          </div>

          <div>
            <label htmlFor="location" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Location
            </label>
            <input
              id="location"
              name="location"
              type="text"
              defaultValue={editingItem?.location || ''}
              placeholder="e.g. Los Angeles, CA"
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
                End Date
              </label>
              <input
                id="endDate"
                name="endDate"
                type="date"
                disabled={isCurrent}
                required={!isCurrent}
                defaultValue={editingItem && !editingItem.current ? formatDateString(editingItem.endDate) : ''}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              id="current"
              name="current"
              type="checkbox"
              value="true"
              checked={isCurrent}
              onChange={(e) => setIsCurrent(e.target.checked)}
              className="h-4 w-4 rounded border-slate-800 bg-[#0d1013] text-teal-500 focus:ring-teal-500/30 cursor-pointer"
            />
            <label htmlFor="current" className="text-[10px] font-mono tracking-wider text-slate-400 uppercase cursor-pointer select-none">
              This is my current role
            </label>
          </div>

          <div>
            <label htmlFor="description" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Role Description
            </label>
            <textarea
              id="description"
              name="description"
              required
              rows={3}
              defaultValue={editingItem?.description || ''}
              placeholder="Summary of scope..."
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30 resize-y"
            />
          </div>

          <div>
            <label htmlFor="responsibilities" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Key Responsibilities (Markdown)
            </label>
            <textarea
              id="responsibilities"
              name="responsibilities"
              rows={3}
              defaultValue={editingItem?.responsibilities || ''}
              placeholder="e.g. - Developed propulsion systems..."
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30 resize-y"
            />
          </div>

          <div>
            <label htmlFor="achievements" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Achievements (Markdown)
            </label>
            <textarea
              id="achievements"
              name="achievements"
              rows={2}
              defaultValue={editingItem?.achievements || ''}
              placeholder="Notable milestones..."
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30 resize-y"
            />
          </div>

          {/* Linked Skills Checkboxes */}
          <div>
            <label className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Link Applied Skills
            </label>
            <div className="max-h-36 overflow-y-auto rounded-lg border border-slate-800 bg-[#0d1013] p-3 space-y-2">
              {skills.length === 0 ? (
                <div className="text-[10px] text-slate-600">No skills registered.</div>
              ) : (
                skills.map((skill) => {
                  const isChecked = editingItem
                    ? editingItem.skills.some((sk) => sk.skillId === skill.id)
                    : false;
                  return (
                    <label key={skill.id} className="flex items-center gap-2 text-xs text-slate-300 hover:text-slate-100 cursor-pointer">
                      <input
                        type="checkbox"
                        name="skills"
                        value={skill.id}
                        defaultChecked={isChecked}
                        className="h-3.5 w-3.5 rounded border-slate-800 bg-[#12161a] text-teal-500 focus:ring-teal-500/30 cursor-pointer"
                      />
                      <span>{skill.name}</span>
                    </label>
                  );
                })
              )}
            </div>
          </div>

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

      {/* Listing Column (2/3) */}
      <div className="lg:col-span-2 rounded-xl border border-slate-800 bg-[#12161a] p-6 shadow-md">
        <h2 className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase mb-4 pb-2 border-b border-slate-900">
          Work History Timeline
        </h2>

        {experiences.length === 0 ? (
          <div className="text-center py-8 text-slate-500">
            <p className="text-xs font-mono uppercase">History Empty</p>
            <p className="mt-1 text-[10px]">No work experiences logged yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="group relative rounded-lg border border-slate-900 bg-[#0d1013] p-4 hover:border-slate-800 transition-colors"
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-200 group-hover:text-teal-400 transition-colors">
                      {exp.position}
                    </h3>
                    <div className="text-xs font-mono text-slate-400 mt-0.5">
                      {exp.organization} {exp.location && `• ${exp.location}`}
                    </div>
                    <div className="text-[10px] font-mono text-slate-500 mt-1">
                      {formatDateString(exp.startDate)} to {exp.current ? 'Present' : formatDateString(exp.endDate)}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditClick(exp)}
                        className="rounded border border-slate-800 bg-[#12161a] px-2 py-1 text-[9px] font-mono text-slate-400 hover:text-slate-200 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(exp.id)}
                        className="rounded border border-slate-800 bg-[#12161a] px-2 py-1 text-[9px] font-mono text-red-400 hover:bg-red-950/10 hover:border-red-500/20 cursor-pointer"
                      >
                        Archive
                      </button>
                    </div>

                    <span className={`rounded px-1.5 py-0.5 text-[8px] font-mono border ${
                      exp.status === ContentStatus.PUBLISHED
                        ? 'text-teal-400 border-teal-500/20 bg-teal-500/5'
                        : exp.status === ContentStatus.DRAFT
                        ? 'text-amber-500 border-amber-500/20 bg-amber-500/5'
                        : 'text-slate-500 border-slate-800 bg-slate-900'
                    }`}>
                      {exp.status}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-400">
                  {exp.description}
                </p>

                {/* Displaying associated skills badges */}
                {exp.skills.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {exp.skills.map((es) => {
                      const matchedSkill = skills.find((s) => s.id === es.skillId);
                      if (!matchedSkill) return null;
                      return (
                        <span
                          key={es.skillId}
                          className="rounded bg-[#12161a] border border-slate-800 px-1.5 py-0.5 text-[9px] font-mono text-slate-400"
                        >
                          {matchedSkill.name}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
