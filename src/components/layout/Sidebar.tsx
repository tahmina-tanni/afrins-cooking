'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { logoutAction } from '@/actions/auth';
import { 
  ShieldCheck, 
  LayoutDashboard, 
  Users, 
  ChefHat, 
  MessageSquare, 
  LogOut, 
  ArrowLeft,
  ExternalLink,
  UtensilsCrossed,
  Sparkles
} from 'lucide-react';

export const AdminSidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { label: 'Executive Deck', href: '/admin', icon: LayoutDashboard },
    { label: 'Cook Registry', href: '/admin/users', icon: Users },
    { label: 'Recipe Moderation', href: '/admin/recipes', icon: ChefHat },
    { label: 'Community Reviews', href: '/admin/comments', icon: MessageSquare },
  ];

  const handleLogout = async () => {
    await logoutAction();
    router.push('/');
    router.refresh();
  };

  return (
    <aside className="w-full md:w-72 bg-[#090D16] text-slate-300 min-h-screen p-6 flex flex-col justify-between border-r border-slate-800/80 shadow-2xl relative">
      <div className="space-y-7">
        
        {/* Admin Brand Badge */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center space-x-3.5 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl pointer-events-none" />
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-600/30 shrink-0">
            <UtensilsCrossed className="w-5 h-5 text-amber-300" />
          </div>
          <div className="overflow-hidden">
            <h2 className="text-sm font-black text-white tracking-tight truncate flex items-center gap-1.5">
              <span>Admin Console</span>
            </h2>
            <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest truncate">
              Afrin&apos;s Cooking Studio
            </p>
          </div>
        </div>

        {/* Section Heading */}
        <div className="px-2 flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
            Core Modules
          </span>
          <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-800/60 px-2 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Online
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-3.5 px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-200 ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-700/30 border border-emerald-500/40'
                    : 'text-slate-400 hover:bg-slate-800/80 hover:text-white border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-300' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

      </div>

      {/* Bottom Actions */}
      <div className="pt-6 border-t border-slate-800/80 space-y-2">
        <Link
          href="/"
          className="flex items-center justify-between px-4 py-2.5 rounded-2xl text-xs font-semibold text-slate-400 hover:bg-slate-800/80 hover:text-white transition border border-transparent hover:border-slate-800"
        >
          <span className="flex items-center gap-2.5">
            <ArrowLeft className="w-4 h-4 text-slate-500" />
            <span>Public Gourmet Site</span>
          </span>
          <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
        </Link>

        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-2.5 px-4 py-2.5 rounded-2xl text-xs font-bold text-rose-400 hover:bg-rose-950/50 hover:text-rose-300 transition cursor-pointer border border-transparent hover:border-rose-900/50"
        >
          <LogOut className="w-4 h-4" />
          <span>Exit Admin Deck</span>
        </button>
      </div>
    </aside>
  );
};
