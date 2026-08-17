'use client';

import React, { useState } from 'react';
import type { ContactInquiry } from '@prisma/client';
import { InquiryStatus } from '@/lib/constants';

interface InquiriesManagerProps {
  inquiries: ContactInquiry[];
  updateStatusAction: (id: string, status: InquiryStatus) => Promise<{ error?: string; success?: boolean }>;
  toggleSpamAction: (id: string) => Promise<{ error?: string; success?: boolean }>;
}

export default function InquiriesManager({ inquiries, updateStatusAction, toggleSpamAction }: InquiriesManagerProps) {
  const [activeTab, setActiveTab] = useState<'INBOX' | 'SPAM'>('INBOX');
  const [selectedInquiry, setSelectedInquiry] = useState<ContactInquiry | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const filteredInquiries = inquiries.filter((inq) => {
    if (activeTab === 'SPAM') return inq.isSpam;
    return !inq.isSpam;
  });

  const handleStatusChange = async (id: string, status: InquiryStatus) => {
    setMessage(null);
    setErrorMsg(null);
    const res = await updateStatusAction(id, status);
    if (res?.success) {
      setMessage(`Inquiry marked as ${status}.`);
      if (selectedInquiry?.id === id) {
        setSelectedInquiry((prev) => prev ? { ...prev, status } : null);
      }
    } else if (res?.error) {
      setErrorMsg(res.error);
    }
  };

  const handleToggleSpam = async (id: string) => {
    setMessage(null);
    setErrorMsg(null);
    const res = await toggleSpamAction(id);
    if (res?.success) {
      const toggledSpam = !selectedInquiry?.isSpam;
      setMessage(toggledSpam ? 'Inquiry marked as SPAM.' : 'Inquiry marked as SAFE.');
      setSelectedInquiry(null);
    } else if (res?.error) {
      setErrorMsg(res.error);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3 font-sans selection:bg-teal-500/20 selection:text-teal-300">
      {/* Listing (2/3) */}
      <div className="lg:col-span-2 rounded-xl border border-slate-800 bg-[#12161a] p-6 shadow-md">
        {/* Inbox Tabs */}
        <div className="flex gap-4 border-b border-slate-900 pb-3 mb-4">
          <button
            onClick={() => { setActiveTab('INBOX'); setSelectedInquiry(null); }}
            className={`font-mono text-xs font-bold tracking-wider pb-1 cursor-pointer transition-colors ${
              activeTab === 'INBOX'
                ? 'text-teal-400 border-b-2 border-teal-500'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            Inbox Feed ({inquiries.filter(i => !i.isSpam).length})
          </button>
          <button
            onClick={() => { setActiveTab('SPAM'); setSelectedInquiry(null); }}
            className={`font-mono text-xs font-bold tracking-wider pb-1 cursor-pointer transition-colors ${
              activeTab === 'SPAM'
                ? 'text-red-400 border-b-2 border-red-500'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            Spam Filter ({inquiries.filter(i => i.isSpam).length})
          </button>
        </div>

        {/* Feedback Messages */}
        {errorMsg && (
          <div role="alert" className="rounded-lg border border-red-500/20 bg-red-950/20 px-3 py-2 text-[11px] font-mono text-red-400 mb-4">
            <span className="font-bold mr-1">[ERR]</span> {errorMsg}
          </div>
        )}
        {message && (
          <div role="alert" className="rounded-lg border border-emerald-500/20 bg-emerald-950/20 px-3 py-2 text-[11px] font-mono text-emerald-400 mb-4">
            <span className="font-bold mr-1">[OK]</span> {message}
          </div>
        )}

        {filteredInquiries.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            <p className="text-xs font-mono uppercase">Inbox Clear</p>
            <p className="mt-1 text-[10px]">No inquiries in this folder.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredInquiries.map((inq) => (
              <div
                key={inq.id}
                onClick={() => setSelectedInquiry(inq)}
                className={`group relative rounded-lg border p-4 transition-colors cursor-pointer text-left ${
                  selectedInquiry?.id === inq.id
                    ? 'border-teal-500/50 bg-[#0d1013]'
                    : 'border-slate-900 bg-[#0d1013] hover:border-slate-800'
                }`}
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-xs font-semibold text-slate-200 group-hover:text-teal-400 transition-colors">
                      {inq.subject || 'No Subject'}
                    </h3>
                    <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                      From: {inq.name} ({inq.email})
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono text-slate-500">
                      {new Date(inq.createdAt).toLocaleDateString()}
                    </span>
                    <span className={`rounded px-1.5 py-0.5 text-[8px] font-mono border ${
                      inq.status === InquiryStatus.NEW
                        ? 'text-teal-400 border-teal-500/20 bg-teal-500/5'
                        : inq.status === InquiryStatus.ARCHIVED
                        ? 'text-slate-500 border-slate-800 bg-slate-900'
                        : 'text-amber-500 border-amber-500/20 bg-amber-500/5'
                    }`}>
                      {inq.status}
                    </span>
                  </div>
                </div>

                <p className="mt-2 text-xs text-slate-400 truncate">
                  {inq.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Reader Panel (1/3) */}
      <div className="rounded-xl border border-slate-800 bg-[#12161a] p-6 shadow-md h-fit">
        <h2 className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase mb-4 pb-2 border-b border-slate-900">
          Inquiry Reader
        </h2>

        {!selectedInquiry ? (
          <div className="text-center py-12 text-slate-500">
            <p className="text-[10px] font-mono uppercase">Select an inquiry to view details</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Header info */}
            <div>
              <div className="text-[9px] font-mono text-slate-500">Subject:</div>
              <h3 className="text-sm font-semibold text-slate-200">{selectedInquiry.subject || 'No Subject'}</h3>
              <div className="text-[9px] font-mono text-slate-500 mt-4">Sender Details:</div>
              <div className="text-xs text-slate-300">{selectedInquiry.name}</div>
              <div className="text-[10px] font-mono text-teal-400 mt-0.5">{selectedInquiry.email}</div>
              {selectedInquiry.phone && <div className="text-[10px] font-mono text-slate-400">{selectedInquiry.phone}</div>}
              {selectedInquiry.company && <div className="text-[10px] font-mono text-slate-400">Company: {selectedInquiry.company}</div>}
              {selectedInquiry.service && (
                <div className="mt-2 rounded bg-teal-500/5 border border-teal-500/10 px-2 py-1 text-[9px] font-mono text-teal-300 w-fit">
                  Interest: {selectedInquiry.service}
                </div>
              )}
            </div>

            {/* Message Body */}
            <div>
              <div className="text-[9px] font-mono text-slate-500 mb-2">Message Body:</div>
              <div className="rounded-lg border border-slate-800 bg-[#0d1013] p-4 text-xs leading-relaxed text-slate-300 whitespace-pre-wrap">
                {selectedInquiry.message}
              </div>
            </div>

            {/* Actions Panel */}
            <div className="space-y-3 pt-4 border-t border-slate-900">
              <div>
                <label htmlFor="status-update" className="block text-[10px] font-mono tracking-wider text-slate-500 uppercase mb-2">
                  Update Inquiry Status
                </label>
                <select
                  id="status-update"
                  value={selectedInquiry.status}
                  onChange={(e) => handleStatusChange(selectedInquiry.id, e.target.value as InquiryStatus)}
                  className="w-full rounded-lg border border-slate-800 bg-[#0d1013] px-3.5 py-2.5 text-xs text-slate-200 transition-colors focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500/30"
                >
                  {Object.values(InquiryStatus).map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleToggleSpam(selectedInquiry.id)}
                  className={`w-full rounded-lg border px-4 py-2.5 text-xs font-mono tracking-wider transition-colors cursor-pointer ${
                    selectedInquiry.isSpam
                      ? 'border-emerald-500/20 bg-emerald-950/10 text-emerald-400 hover:bg-emerald-950/20'
                      : 'border-red-500/20 bg-red-950/10 text-red-400 hover:bg-red-950/20'
                  }`}
                >
                  {selectedInquiry.isSpam ? '[Mark Safe]' : '[Flag as Spam]'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
