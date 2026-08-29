import React from 'react';
import Link from 'next/link';
import { getAdminStatsAction } from '@/actions/admin';
import { formatDate } from '@/lib/utils';
import { Users, ChefHat, MessageSquare, Bookmark, ShieldCheck, ArrowUpRight, Sparkles, Activity, UtensilsCrossed } from 'lucide-react';

export default async function AdminOverviewPage() {
  const stats = await getAdminStatsAction();

  return (
    <div className="space-y-8">
      {/* Overview Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold mb-2 shadow-inner">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span>Telemetry Dashboard</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight font-display">
            Platform Analytics &amp; Control
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time telemetry and database overview for Afrin&apos;s Cooking platform.
          </p>
        </div>
      </div>

      {/* KPI Cards Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-[#0B0F19] p-6 rounded-3xl border border-slate-800/80 shadow-2xl space-y-3 relative overflow-hidden group hover:border-emerald-500/40 transition">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Registered Cooks</span>
            <div className="p-2.5 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div>
            <p className="text-3xl font-black text-white font-display">{stats.totalUsers}</p>
            <p className="text-[10px] text-emerald-400 font-bold mt-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Active Community Members</span>
            </p>
          </div>
        </div>

        <div className="bg-[#0B0F19] p-6 rounded-3xl border border-slate-800/80 shadow-2xl space-y-3 relative overflow-hidden group hover:border-emerald-500/40 transition">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Published Recipes</span>
            <div className="p-2.5 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <ChefHat className="w-4 h-4" />
            </div>
          </div>
          <div>
            <p className="text-3xl font-black text-white font-display">{stats.totalRecipes}</p>
            <p className="text-[10px] text-slate-400 font-medium mt-1">
              Available in public cookbook
            </p>
          </div>
        </div>

        <div className="bg-[#0B0F19] p-6 rounded-3xl border border-slate-800/80 shadow-2xl space-y-3 relative overflow-hidden group hover:border-emerald-500/40 transition">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kitchen Notes</span>
            <div className="p-2.5 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <MessageSquare className="w-4 h-4" />
            </div>
          </div>
          <div>
            <p className="text-3xl font-black text-white font-display">{stats.totalComments}</p>
            <p className="text-[10px] text-slate-400 font-medium mt-1">
              Comments &amp; reviews posted
            </p>
          </div>
        </div>

        <div className="bg-[#0B0F19] p-6 rounded-3xl border border-slate-800/80 shadow-2xl space-y-3 relative overflow-hidden group hover:border-emerald-500/40 transition">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Recipe Saves</span>
            <div className="p-2.5 rounded-2xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
              <Bookmark className="w-4 h-4" />
            </div>
          </div>
          <div>
            <p className="text-3xl font-black text-white font-display">{stats.totalFavorites}</p>
            <p className="text-[10px] text-slate-400 font-medium mt-1">
              Cookbook bookmarks
            </p>
          </div>
        </div>
      </div>

      {/* Realtime Tables Preview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Registered Users */}
        <div className="bg-[#0B0F19] p-6 sm:p-7 rounded-3xl border border-slate-800/80 shadow-2xl space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-400" />
              <span>Recent Cook Registrations</span>
            </h3>
            <Link href="/admin/users" className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
              View All <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-slate-800/60">
            {stats.recentUsers.map((u) => (
              <div key={u.id} className="py-3.5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white">{u.name}</p>
                  <p className="text-[11px] text-slate-400">{u.email}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                    u.role === 'ADMIN' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' : 'bg-slate-800 text-slate-300'
                  }`}>
                    {u.role}
                  </span>
                  <p className="text-[10px] text-slate-500 mt-1">{formatDate(u.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Recipes */}
        <div className="bg-[#0B0F19] p-6 sm:p-7 rounded-3xl border border-slate-800/80 shadow-2xl space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
              <ChefHat className="w-4 h-4 text-amber-400" />
              <span>Recent Recipe Submissions</span>
            </h3>
            <Link href="/admin/recipes" className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
              View All <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-slate-800/60">
            {stats.recentRecipes.map((r) => (
              <div key={r.id} className="py-3.5 flex items-center justify-between">
                <div className="max-w-[200px] sm:max-w-xs">
                  <p className="text-xs font-bold text-white truncate">{r.title}</p>
                  <p className="text-[11px] text-slate-400 truncate">By {r.author.name} • {r.category}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                    r.status === 'PUBLISHED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                    r.status === 'DRAFT' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                  }`}>
                    {r.status}
                  </span>
                  <p className="text-[10px] text-slate-500 mt-1">{formatDate(r.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
