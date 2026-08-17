import React from 'react';

interface StatCardProps {
  title: string;
  value: number;
  description: string;
  type?: 'default' | 'alert' | 'success';
}

export default function StatCard({ title, value, description, type = 'default' }: StatCardProps) {
  const accentColor =
    type === 'alert'
      ? 'text-amber-500 border-amber-500/20 bg-amber-500/5'
      : type === 'success'
      ? 'text-emerald-500 border-emerald-500/20 bg-emerald-500/5'
      : 'text-teal-400 border-teal-500/20 bg-teal-500/5';

  return (
    <div className="rounded-xl border border-slate-800 bg-[#12161a] p-6 shadow-md transition-all font-sans">
      <p className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
        {title}
      </p>
      <div className="mt-3 flex items-baseline justify-between">
        <span className={`text-3xl font-mono font-medium tracking-tight ${accentColor.split(' ')[0]}`}>
          {value}
        </span>
        <span className={`rounded border px-2 py-0.5 text-[8px] font-mono tracking-wide ${accentColor.split(' ').slice(1).join(' ')}`}>
          {type === 'alert' ? 'ACTION REQUIRED' : type === 'success' ? 'ACTIVE' : 'SAVED'}
        </span>
      </div>
      <p className="mt-2 text-xs text-slate-400">
        {description}
      </p>
    </div>
  );
}
