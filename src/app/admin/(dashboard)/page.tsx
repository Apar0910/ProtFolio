import React from 'react';
import { getDashboardData } from '@/lib/data/dashboard';
import StatCard from '@/components/admin/StatCard';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  let data;
  let errorMsg = '';

  try {
    data = await getDashboardData();
  } catch (error: any) {
    console.error('❌ [AuRoneX] Dashboard load error:', error);
    errorMsg = 'Failed to load system metrics. Please check connection variables.';
  }

  // 1. Error state handling
  if (errorMsg || !data) {
    return (
      <div className="rounded-xl border border-red-500/20 bg-red-950/10 p-6 text-center font-sans">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500/10 text-red-400 mx-auto mb-3 border border-red-500/20 font-mono text-sm font-bold">
          !
        </div>
        <h2 className="font-mono text-sm font-semibold uppercase text-red-400">Database Query Failure</h2>
        <p className="mt-1 text-xs text-slate-400">{errorMsg || 'Database response timeout.'}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 font-sans selection:bg-teal-500/20 selection:text-teal-300">
      {/* Title Header */}
      <div>
        <h1 className="text-xl font-mono font-bold tracking-wider text-slate-200 uppercase">
          System Dashboard
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Real-time telemetry and portfolio status registry
        </p>
      </div>

      {/* Grid Summary Stats */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Active Projects"
          value={data.publishedProjects}
          description="Total published case studies live on portfolio"
          type="success"
        />
        <StatCard
          title="Actionable Inquiries"
          value={data.unreadInquiries}
          description="Unread contact submissions requiring check"
          type={data.unreadInquiries > 0 ? 'alert' : 'success'}
        />
        <StatCard
          title="Draft Content"
          value={data.draftContent}
          description="Saved offline drafts pending publishing approval"
          type="default"
        />
        <StatCard
          title="Active Services"
          value={data.publishedServices}
          description="Freelance service listings active on public site"
          type="success"
        />
      </div>

      {/* Main split display: Inquiries on left, Activity on right */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left Column: Contact Inquiries */}
        <section className="rounded-xl border border-slate-800 bg-[#12161a] p-6 shadow-md flex flex-col h-[400px] overflow-hidden">
          <div className="mb-4 flex items-center justify-between pb-3 border-b border-slate-900">
            <h2 className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase">
              Inbox Queue (New Submissions)
            </h2>
            <span className="rounded bg-teal-500/10 border border-teal-500/20 px-2 py-0.5 text-[8px] font-mono text-teal-400">
              Live Feed
            </span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            {data.recentInquiries.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center p-6">
                <p className="text-xs font-mono text-slate-500 uppercase">Queue Clear</p>
                <p className="mt-1 text-[10px] text-slate-500">No new contact messages received.</p>
              </div>
            ) : (
              data.recentInquiries.map((inquiry) => (
                <div
                  key={inquiry.id}
                  className="rounded-lg border border-slate-900 bg-[#0d1013] p-4 hover:border-slate-800 transition-colors focus-within:ring-1 focus-within:ring-teal-500/30"
                >
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="text-xs font-semibold text-slate-200 truncate">
                      {inquiry.name}
                    </h3>
                    <span className="text-[9px] font-mono text-slate-500 whitespace-nowrap">
                      {new Date(inquiry.createdAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  <p className="text-[10px] font-mono text-slate-400 mt-0.5 truncate">
                    {inquiry.email}
                  </p>
                  <div className="mt-2 text-xs text-slate-300 border-t border-slate-900/50 pt-2 line-clamp-2">
                    <span className="font-mono text-[10px] text-teal-400 mr-1.5 uppercase">
                      Subj:
                    </span>
                    {inquiry.subject || 'No Subject'}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Right Column: Activity Logs */}
        <section className="rounded-xl border border-slate-800 bg-[#12161a] p-6 shadow-md flex flex-col h-[400px] overflow-hidden">
          <div className="mb-4 flex items-center justify-between pb-3 border-b border-slate-900">
            <h2 className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase">
              Recent Modifications
            </h2>
            <span className="rounded bg-slate-800 px-2 py-0.5 text-[8px] font-mono text-slate-500">
              Audit Log
            </span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            {data.recentActivity.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center p-6">
                <p className="text-xs font-mono text-slate-500 uppercase">Log Empty</p>
                <p className="mt-1 text-[10px] text-slate-500">No content records modified recently.</p>
              </div>
            ) : (
              data.recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start justify-between rounded-lg border border-slate-900 bg-[#0d1013] p-4 hover:border-slate-800 transition-colors"
                >
                  <div className="space-y-1 truncate mr-4">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-slate-800/80 px-1.5 py-0.5 text-[9px] font-mono font-medium text-slate-400 tracking-wide uppercase">
                        {activity.type}
                      </span>
                      <h3 className="text-xs font-semibold text-slate-200 truncate">
                        {activity.title}
                      </h3>
                    </div>
                    <p className="text-[9px] font-mono text-slate-500">
                      Modified:{' '}
                      {new Date(activity.updatedAt).toLocaleString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>

                  <span
                    className={`rounded px-1.5 py-0.5 text-[8px] font-mono font-medium uppercase border ${
                      activity.status === 'PUBLISHED'
                        ? 'text-teal-400 border-teal-500/20 bg-teal-500/5'
                        : 'text-amber-500 border-amber-500/20 bg-amber-500/5'
                    }`}
                  >
                    {activity.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
