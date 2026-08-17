'use client';

import React, { useState, useActionState, startTransition } from 'react';
import type { Project, Skill, Technology, Media, ProjectSkill } from '@prisma/client';
import { ContentStatus, ProjectStatus } from '@/lib/constants';

interface ProjectWithRelations extends Project {
  skills: ProjectSkill[];
  technologies: Technology[];
  media: Media[];
}

interface ProjectManagerProps {
  projects: ProjectWithRelations[];
  skills: Skill[];
  technologies: Technology[];
  media: Media[];
  saveAction: (prevState: any, formData: FormData) => Promise<{ error?: string; success?: boolean }>;
  deleteAction: (id: string) => Promise<{ error?: string; success?: boolean }>;
}

export default function ProjectManager({ projects, skills, technologies, media, saveAction, deleteAction }: ProjectManagerProps) {
  const [editingItem, setEditingItem] = useState<ProjectWithRelations | null>(null);
  const [state, formAction, isPending] = useActionState(saveAction, null);
  const [message, setMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleEditClick = (item: ProjectWithRelations) => {
    setEditingItem(item);
    setMessage(null);
    setErrorMsg(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
        setMessage('Project saved successfully.');
        setEditingItem(null);
        event.currentTarget.reset();
      } else if (res?.error) {
        setErrorMsg(res.error);
      }
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to soft-delete this project case study? It will be archived.')) {
      return;
    }
    setMessage(null);
    setErrorMsg(null);
    const res = await deleteAction(id);
    if (res?.success) {
      setMessage('Project archived/soft-deleted successfully.');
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
    <div className="grid gap-8 xl:grid-cols-3 font-sans selection:bg-teal-500/20 selection:text-teal-300">
      {/* Editor Column */}
      <div className="xl:col-span-1 rounded-xl border border-slate-800 bg-[#12161a] p-6 shadow-md h-fit">
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-900">
          <h2 className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase">
            {editingItem ? 'Edit Project' : 'Log Project'}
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
            <label htmlFor="title" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Project Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              required
              defaultValue={editingItem?.title || ''}
              placeholder="e.g. AuRoneX Dashboard"
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            />
          </div>

          <div>
            <label htmlFor="slug" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Slug (Optional)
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

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="category" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Category
              </label>
              <input
                id="category"
                name="category"
                type="text"
                defaultValue={editingItem?.category || ''}
                placeholder="Software / Mechatronics"
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>

            <div>
              <label htmlFor="date" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Project Date
              </label>
              <input
                id="date"
                name="date"
                type="date"
                required
                defaultValue={editingItem ? formatDateString(editingItem.date) : ''}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label htmlFor="role" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Role
              </label>
              <input
                id="role"
                name="role"
                type="text"
                defaultValue={editingItem?.role || ''}
                placeholder="Lead Dev"
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>

            <div>
              <label htmlFor="team" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Team
              </label>
              <input
                id="team"
                name="team"
                type="text"
                defaultValue={editingItem?.team || ''}
                placeholder="Solo / 3 members"
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>

            <div>
              <label htmlFor="client" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Client
              </label>
              <input
                id="client"
                name="client"
                type="text"
                defaultValue={editingItem?.client || ''}
                placeholder="Self / NASA"
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>
          </div>

          <div>
            <label htmlFor="shortDescription" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Short Description
            </label>
            <input
              id="shortDescription"
              name="shortDescription"
              type="text"
              required
              defaultValue={editingItem?.shortDescription || ''}
              placeholder="Elevator pitch summary..."
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            />
          </div>

          <div>
            <label htmlFor="fullDescription" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Full Description (Markdown)
            </label>
            <textarea
              id="fullDescription"
              name="fullDescription"
              required
              rows={3}
              defaultValue={editingItem?.fullDescription || ''}
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30 resize-y"
            />
          </div>

          {/* Details tabs / fields */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="problem" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                The Problem
              </label>
              <textarea
                id="problem"
                name="problem"
                rows={2}
                defaultValue={editingItem?.problem || ''}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30 resize-y"
              />
            </div>

            <div>
              <label htmlFor="approach" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                The Approach
              </label>
              <textarea
                id="approach"
                name="approach"
                rows={2}
                defaultValue={editingItem?.approach || ''}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30 resize-y"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="solution" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                The Solution
              </label>
              <textarea
                id="solution"
                name="solution"
                rows={2}
                defaultValue={editingItem?.solution || ''}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30 resize-y"
              />
            </div>

            <div>
              <label htmlFor="results" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                The Results
              </label>
              <textarea
                id="results"
                name="results"
                rows={2}
                defaultValue={editingItem?.results || ''}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30 resize-y"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="githubUrl" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                GitHub URL
              </label>
              <input
                id="githubUrl"
                name="githubUrl"
                type="text"
                defaultValue={editingItem?.githubUrl || ''}
                placeholder="https://github.com/..."
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>

            <div>
              <label htmlFor="liveUrl" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Live URL
              </label>
              <input
                id="liveUrl"
                name="liveUrl"
                type="text"
                defaultValue={editingItem?.liveUrl || ''}
                placeholder="https://live.domain.com"
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>
          </div>

          {/* Relations check boxes grids */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1">
                Skills
              </label>
              <div className="h-32 overflow-y-auto rounded-lg border border-slate-800 bg-[#0d1013] p-2 space-y-1.5">
                {skills.map((skill) => {
                  const isChecked = editingItem?.skills.some((sk) => sk.skillId === skill.id);
                  return (
                    <label key={skill.id} className="flex items-center gap-1.5 text-[10px] text-slate-300 hover:text-slate-100 cursor-pointer">
                      <input
                        type="checkbox"
                        name="skills"
                        value={skill.id}
                        defaultChecked={isChecked}
                        className="h-3 w-3 rounded border-slate-800 bg-[#12161a] text-teal-500 focus:ring-teal-500/30 cursor-pointer"
                      />
                      <span className="truncate">{skill.name}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1">
                Tech Stack
              </label>
              <div className="h-32 overflow-y-auto rounded-lg border border-slate-800 bg-[#0d1013] p-2 space-y-1.5">
                {technologies.map((tech) => {
                  const isChecked = editingItem?.technologies.some((t) => t.id === tech.id);
                  return (
                    <label key={tech.id} className="flex items-center gap-1.5 text-[10px] text-slate-300 hover:text-slate-100 cursor-pointer">
                      <input
                        type="checkbox"
                        name="technologies"
                        value={tech.id}
                        defaultChecked={isChecked}
                        className="h-3 w-3 rounded border-slate-800 bg-[#12161a] text-teal-500 focus:ring-teal-500/30 cursor-pointer"
                      />
                      <span className="truncate">{tech.name}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1">
                Media Attach
              </label>
              <div className="h-32 overflow-y-auto rounded-lg border border-slate-800 bg-[#0d1013] p-2 space-y-1.5">
                {media.length === 0 ? (
                  <div className="text-[9px] text-slate-600">No media assets.</div>
                ) : (
                  media.map((med) => {
                    const isChecked = editingItem?.media.some((m) => m.id === med.id);
                    return (
                      <label key={med.id} className="flex items-center gap-1.5 text-[10px] text-slate-300 hover:text-slate-100 cursor-pointer">
                        <input
                          type="checkbox"
                          name="media"
                          value={med.id}
                          defaultChecked={isChecked}
                          className="h-3 w-3 rounded border-slate-800 bg-[#12161a] text-teal-500 focus:ring-teal-500/30 cursor-pointer"
                        />
                        <span className="truncate">{med.title || med.url}</span>
                      </label>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="status" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Completion Status
              </label>
              <select
                id="status"
                name="status"
                defaultValue={editingItem?.status || ProjectStatus.CONCEPT}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              >
                {Object.values(ProjectStatus).map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contentStatus" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Publish status
              </label>
              <select
                id="contentStatus"
                name="contentStatus"
                defaultValue={editingItem?.contentStatus || ContentStatus.DRAFT}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              >
                {Object.values(ContentStatus).map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              id="featured"
              name="featured"
              defaultValue={editingItem?.featured ? 'true' : 'false'}
              className="rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-teal-500"
            >
              <option value="false">Standard Item</option>
              <option value="true">Featured (Home Grid)</option>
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
      <div className="xl:col-span-2 rounded-xl border border-slate-800 bg-[#12161a] p-6 shadow-md">
        <h2 className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase mb-4 pb-2 border-b border-slate-900">
          Projects Showcase Index
        </h2>

        {projects.length === 0 ? (
          <div className="text-center py-8 text-slate-500">
            <p className="text-xs font-mono uppercase">Index Empty</p>
            <p className="mt-1 text-[10px]">No projects configured yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="group relative rounded-lg border border-slate-900 bg-[#0d1013] p-4 hover:border-slate-800 transition-colors"
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-200 group-hover:text-teal-400 transition-colors">
                      {proj.title}
                    </h3>
                    <div className="text-xs font-mono text-slate-400 mt-0.5">
                      {proj.category && `${proj.category}`} {proj.client && `• Client: ${proj.client}`}
                    </div>
                    <div className="text-[10px] font-mono text-slate-500 mt-1">
                      Date: {formatDateString(proj.date)} • Completion: {proj.status}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditClick(proj)}
                        className="rounded border border-slate-800 bg-[#12161a] px-2 py-1 text-[9px] font-mono text-slate-400 hover:text-slate-200 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(proj.id)}
                        className="rounded border border-slate-800 bg-[#12161a] px-2 py-1 text-[9px] font-mono text-red-400 hover:bg-red-950/10 hover:border-red-500/20 cursor-pointer"
                      >
                        Archive
                      </button>
                    </div>

                    <div className="flex gap-1.5 items-center">
                      <span className={`rounded px-1.5 py-0.5 text-[8px] font-mono border ${
                        proj.contentStatus === ContentStatus.PUBLISHED
                          ? 'text-teal-400 border-teal-500/20 bg-teal-500/5'
                          : proj.contentStatus === ContentStatus.DRAFT
                          ? 'text-amber-500 border-amber-500/20 bg-amber-500/5'
                          : 'text-slate-500 border-slate-800 bg-slate-900'
                      }`}>
                        {proj.contentStatus}
                      </span>
                      {proj.featured && (
                        <span className="rounded bg-teal-500/10 border border-teal-500/20 px-1 py-0.2 text-[7px] font-mono text-teal-400 font-bold">
                          FEATURED
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-400 line-clamp-2">
                  {proj.shortDescription}
                </p>

                {/* Displaying associated skills & tech badges */}
                {(proj.skills.length > 0 || proj.technologies.length > 0) && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {proj.technologies.map((t) => (
                      <span
                        key={t.id}
                        className="rounded bg-teal-500/5 border border-teal-500/10 px-1.5 py-0.5 text-[9px] font-mono text-teal-300"
                      >
                        {t.name}
                      </span>
                    ))}
                    {proj.skills.map((ps) => {
                      const matchedSkill = skills.find((s) => s.id === ps.skillId);
                      if (!matchedSkill) return null;
                      return (
                        <span
                          key={ps.skillId}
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
