'use client';

import React, { useState, useActionState, startTransition } from 'react';
import type { Testimonial, Project, Service } from '@prisma/client';
import { ContentStatus } from '@/lib/constants';

interface TestimonialWithRelations extends Testimonial {
  project: Project | null;
  service: Service | null;
}

interface TestimonialManagerProps {
  testimonials: TestimonialWithRelations[];
  projects: Project[];
  services: Service[];
  saveAction: (prevState: any, formData: FormData) => Promise<{ error?: string; success?: boolean }>;
  deleteAction: (id: string) => Promise<{ error?: string; success?: boolean }>;
}

export default function TestimonialManager({ testimonials, projects, services, saveAction, deleteAction }: TestimonialManagerProps) {
  const [editingItem, setEditingItem] = useState<TestimonialWithRelations | null>(null);
  const [state, formAction, isPending] = useActionState(saveAction, null);
  const [message, setMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleEditClick = (item: TestimonialWithRelations) => {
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
        setMessage('Testimonial saved successfully.');
        setEditingItem(null);
        event.currentTarget.reset();
      } else if (res?.error) {
        setErrorMsg(res.error);
      }
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to soft-delete this testimonial? It will be archived.')) {
      return;
    }
    setMessage(null);
    setErrorMsg(null);
    const res = await deleteAction(id);
    if (res?.success) {
      setMessage('Testimonial archived/soft-deleted successfully.');
      if (editingItem?.id === id) setEditingItem(null);
    } else if (res?.error) {
      setErrorMsg(res.error);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3 font-sans selection:bg-teal-500/20 selection:text-teal-300">
      {/* Editor Column */}
      <div className="rounded-xl border border-slate-800 bg-[#12161a] p-6 shadow-md h-fit">
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-900">
          <h2 className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase">
            {editingItem ? 'Edit Testimonial' : 'Create Testimonial'}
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
            <label htmlFor="name" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Client Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              defaultValue={editingItem?.name || ''}
              placeholder="e.g. Elon Musk"
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="designation" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Designation
              </label>
              <input
                id="designation"
                name="designation"
                type="text"
                defaultValue={editingItem?.designation || ''}
                placeholder="e.g. CTO"
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>

            <div>
              <label htmlFor="organization" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Organization
              </label>
              <input
                id="organization"
                name="organization"
                type="text"
                defaultValue={editingItem?.organization || ''}
                placeholder="e.g. SpaceX"
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>
          </div>

          <div>
            <label htmlFor="photo" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Client Photo URL
            </label>
            <input
              id="photo"
              name="photo"
              type="text"
              defaultValue={editingItem?.photo || ''}
              placeholder="https://verify.domain.com/photo.jpg"
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            />
          </div>

          <div>
            <label htmlFor="quote" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Quote / Testimonial
            </label>
            <textarea
              id="quote"
              name="quote"
              required
              rows={3}
              defaultValue={editingItem?.quote || ''}
              placeholder="Highly professional engineer..."
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30 resize-y"
            />
          </div>

          {/* Links to projects / services */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="projectId" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Related Project
              </label>
              <select
                id="projectId"
                name="projectId"
                defaultValue={editingItem?.projectId || ''}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              >
                <option value="">None (General)</option>
                {projects.map((proj) => (
                  <option key={proj.id} value={proj.id}>{proj.title}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="serviceId" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Related Service
              </label>
              <select
                id="serviceId"
                name="serviceId"
                defaultValue={editingItem?.serviceId || ''}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              >
                <option value="">None (General)</option>
                {services.map((serv) => (
                  <option key={serv.id} value={serv.id}>{serv.name}</option>
                ))}
              </select>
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

      {/* Listing Column */}
      <div className="lg:col-span-2 rounded-xl border border-slate-800 bg-[#12161a] p-6 shadow-md">
        <h2 className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase mb-4 pb-2 border-b border-slate-900">
          Client Feedback Feed
        </h2>

        {testimonials.length === 0 ? (
          <div className="text-center py-8 text-slate-500">
            <p className="text-xs font-mono uppercase">Feed Empty</p>
            <p className="mt-1 text-[10px]">No testimonials added yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {testimonials.map((test) => (
              <div
                key={test.id}
                className="group relative rounded-lg border border-slate-900 bg-[#0d1013] p-4 hover:border-slate-800 transition-colors"
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-200 group-hover:text-teal-400 transition-colors">
                      {test.name}
                    </h3>
                    <div className="text-xs font-mono text-slate-400 mt-0.5">
                      {test.designation} {test.organization && `at ${test.organization}`}
                    </div>
                    {(test.project || test.service) && (
                      <div className="text-[9px] font-mono text-teal-400 mt-1">
                        Linked: {test.project?.title || test.service?.name}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditClick(test)}
                        className="rounded border border-slate-800 bg-[#12161a] px-2 py-1 text-[9px] font-mono text-slate-400 hover:text-slate-200 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(test.id)}
                        className="rounded border border-slate-800 bg-[#12161a] px-2 py-1 text-[9px] font-mono text-red-400 hover:bg-red-950/10 hover:border-red-500/20 cursor-pointer"
                      >
                        Archive
                      </button>
                    </div>

                    <span className={`rounded px-1.5 py-0.5 text-[8px] font-mono border ${
                      test.status === ContentStatus.PUBLISHED
                        ? 'text-teal-400 border-teal-500/20 bg-teal-500/5'
                        : test.status === ContentStatus.DRAFT
                        ? 'text-amber-500 border-amber-500/20 bg-amber-500/5'
                        : 'text-slate-500 border-slate-800 bg-slate-900'
                    }`}>
                      {test.status}
                    </span>
                  </div>
                </div>

                <blockquote className="mt-3 text-xs italic leading-relaxed text-slate-400 border-l border-slate-800 pl-3">
                  &ldquo;{test.quote}&rdquo;
                </blockquote>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
