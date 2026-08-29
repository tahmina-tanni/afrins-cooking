import React from 'react';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { AdminSidebar } from '@/components/layout/Sidebar';
import { ShieldCheck, User, Bell, Sparkles, Activity } from 'lucide-react';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  if (!session) {
    redirect('/login?callbackUrl=/admin');
  }

  if (session.role !== 'ADMIN') {
    redirect('/access-denied');
  }

  return (
    <div className="min-h-screen bg-[#06080F] text-slate-100 flex flex-col md:flex-row font-sans selection:bg-emerald-500 selection:text-white">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Executive Command Header */}
        <header className="h-16 border-b border-slate-800/80 bg-[#0B0F19]/80 backdrop-blur-xl px-6 sm:px-10 flex items-center justify-between sticky top-0 z-40 shadow-sm">
          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 shadow-inner">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Studio Master Control Node
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2.5 bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-2xl text-xs shadow-inner">
              <div className="w-6 h-6 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 text-slate-950 font-black flex items-center justify-center text-[10px] shadow-sm">
                {session.name.charAt(0).toUpperCase()}
              </div>
              <span className="font-bold text-slate-200 hidden sm:inline">{session.name}</span>
              <span className="text-[9px] font-black text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                Root
              </span>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-6 sm:p-10 overflow-y-auto bg-[#06080F]">
          <div className="max-w-7xl mx-auto space-y-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
