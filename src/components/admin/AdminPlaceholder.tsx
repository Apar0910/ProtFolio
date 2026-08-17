import React from 'react';

interface AdminPlaceholderProps {
  title: string;
}

export default function AdminPlaceholder({ title }: AdminPlaceholderProps) {
  return (
    <div className="flex h-[60vh] flex-col items-center justify-center rounded-xl border border-dashed border-slate-800/80 bg-[#12161a]/40 p-8 text-center font-sans selection:bg-teal-500/20 selection:text-teal-300">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-500/10 text-teal-400 mb-4 border border-teal-500/20">
        <span className="font-mono text-lg font-bold">!</span>
      </div>
      <h2 className="text-lg font-mono font-medium tracking-wider text-slate-200 uppercase">
        {title} Module
      </h2>
      <p className="mt-2 max-w-sm text-xs leading-relaxed text-slate-400">
        This administration section is currently under development. Reusable CRUD forms and asset registers will be initialized during the next phase.
      </p>
      <div className="mt-6 flex gap-3">
        <div className="rounded border border-slate-800 bg-[#0d1013] px-3 py-1 text-[10px] font-mono tracking-wider text-slate-500 uppercase">
          Status: Planned (Phase 1C-D)
        </div>
      </div>
    </div>
  );
}
