'use client';

import React, { useState, useActionState, startTransition } from 'react';
import type { Certification, Skill, CertificationSkill } from '@prisma/client';
import { ContentStatus } from '@/lib/constants';

interface CertificationWithSkills extends Certification {
  skills: CertificationSkill[];
}

interface CertificationManagerProps {
  certifications: CertificationWithSkills[];
  skills: Skill[];
  saveAction: (prevState: any, formData: FormData) => Promise<{ error?: string; success?: boolean }>;
  deleteAction: (id: string) => Promise<{ error?: string; success?: boolean }>;
}

export default function CertificationManager({ certifications, skills, saveAction, deleteAction }: CertificationManagerProps) {
  const [editingItem, setEditingItem] = useState<CertificationWithSkills | null>(null);
  const [state, formAction, isPending] = useActionState(saveAction, null);
  const [message, setMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleEditClick = (item: CertificationWithSkills) => {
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
        setMessage('Certification saved successfully.');
        setEditingItem(null);
        event.currentTarget.reset();
      } else if (res?.error) {
        setErrorMsg(res.error);
      }
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to soft-delete this certification item? It will be archived.')) {
      return;
    }
    setMessage(null);
    setErrorMsg(null);
    const res = await deleteAction(id);
    if (res?.success) {
      setMessage('Certification archived/soft-deleted successfully.');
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
            {editingItem ? 'Edit Credential' : 'Log Credential'}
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
              Certification Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              defaultValue={editingItem?.name || ''}
              placeholder="e.g. Certified SolidWorks Associate"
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
            <label htmlFor="issuer" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Credential Issuer
            </label>
            <input
              id="issuer"
              name="issuer"
              type="text"
              required
              defaultValue={editingItem?.issuer || ''}
              placeholder="e.g. Dassault Systèmes"
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="issueDate" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Issue Date
              </label>
              <input
                id="issueDate"
                name="issueDate"
                type="date"
                required
                defaultValue={editingItem ? formatDateString(editingItem.issueDate) : ''}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>

            <div>
              <label htmlFor="expiryDate" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Expiry Date (Optional)
              </label>
              <input
                id="expiryDate"
                name="expiryDate"
                type="date"
                defaultValue={editingItem ? formatDateString(editingItem.expiryDate) : ''}
                className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
              />
            </div>
          </div>

          <div>
            <label htmlFor="credentialId" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Credential ID
            </label>
            <input
              id="credentialId"
              name="credentialId"
              type="text"
              defaultValue={editingItem?.credentialId || ''}
              placeholder="e.g. C-8GNS829NJ"
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            />
          </div>

          <div>
            <label htmlFor="credentialUrl" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Credential Verification URL
            </label>
            <input
              id="credentialUrl"
              name="credentialUrl"
              type="text"
              defaultValue={editingItem?.credentialUrl || ''}
              placeholder="https://verify.domain.com/cert/123"
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            />
          </div>

          <div>
            <label htmlFor="certificateMedia" className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Certificate Media Asset URL
            </label>
            <input
              id="certificateMedia"
              name="certificateMedia"
              type="text"
              defaultValue={editingItem?.certificateMedia || ''}
              placeholder="https://verify.domain.com/image.jpg"
              className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-600 transition-colors focus:border-teal-500/50 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
            />
          </div>

          {/* Linked Skills Checkboxes */}
          <div>
            <label className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
              Associated Skills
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

      {/* Listing Column */}
      <div className="lg:col-span-2 rounded-xl border border-slate-800 bg-[#12161a] p-6 shadow-md">
        <h2 className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase mb-4 pb-2 border-b border-slate-900">
          Logged Credentials
        </h2>

        {certifications.length === 0 ? (
          <div className="text-center py-8 text-slate-500">
            <p className="text-xs font-mono uppercase">Timeline Empty</p>
            <p className="mt-1 text-[10px]">No credentials configured yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="group relative rounded-lg border border-slate-900 bg-[#0d1013] p-4 hover:border-slate-800 transition-colors"
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-200 group-hover:text-teal-400 transition-colors">
                      {cert.name}
                    </h3>
                    <div className="text-xs font-mono text-slate-400 mt-0.5">
                      {cert.issuer} {cert.credentialId && `• ID: ${cert.credentialId}`}
                    </div>
                    <div className="text-[10px] font-mono text-slate-500 mt-1">
                      Issued: {formatDateString(cert.issueDate)} {cert.expiryDate && `• Expires: ${formatDateString(cert.expiryDate)}`}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditClick(cert)}
                        className="rounded border border-slate-800 bg-[#12161a] px-2 py-1 text-[9px] font-mono text-slate-400 hover:text-slate-200 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(cert.id)}
                        className="rounded border border-slate-800 bg-[#12161a] px-2 py-1 text-[9px] font-mono text-red-400 hover:bg-red-950/10 hover:border-red-500/20 cursor-pointer"
                      >
                        Archive
                      </button>
                    </div>

                    <span className={`rounded px-1.5 py-0.5 text-[8px] font-mono border ${
                      cert.status === ContentStatus.PUBLISHED
                        ? 'text-teal-400 border-teal-500/20 bg-teal-500/5'
                        : cert.status === ContentStatus.DRAFT
                        ? 'text-amber-500 border-amber-500/20 bg-amber-500/5'
                        : 'text-slate-500 border-slate-800 bg-slate-900'
                    }`}>
                      {cert.status}
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex gap-4 text-xs font-mono">
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-400 hover:text-teal-300"
                    >
                      [Verify Link]
                    </a>
                  )}
                  {cert.certificateMedia && (
                    <a
                      href={cert.certificateMedia}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-slate-300"
                    >
                      [View Certificate]
                    </a>
                  )}
                </div>

                {/* Displaying associated skills badges */}
                {cert.skills.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cert.skills.map((cs) => {
                      const matchedSkill = skills.find((s) => s.id === cs.skillId);
                      if (!matchedSkill) return null;
                      return (
                        <span
                          key={cs.skillId}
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
