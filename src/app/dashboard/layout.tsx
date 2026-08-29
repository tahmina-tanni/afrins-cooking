import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import {
  LayoutDashboard,
  ChefHat,
  Bookmark,
  PlusCircle,
  User,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed
} from 'lucide-react';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  if (!session) {
    redirect('/login?callbackUrl=/dashboard');
  }

  const navItems = [
    { label: 'Studio Overview', href: '/dashboard', icon: LayoutDashboard },
    { label: 'My Kitchen Recipes', href: '/dashboard/recipes', icon: ChefHat },
    { label: 'Saved Bookmarks', href: '/dashboard/saved', icon: Bookmark },
    { label: 'Publish New Recipe', href: '/dashboard/create', icon: PlusCircle },
    { label: 'Profile Settings', href: '/dashboard/profile', icon: User },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC]">
      <Navbar user={session} />

      <main className="flex-grow py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left Sidebar Deck (4 Cols) */}
            <aside className="md:col-span-4 lg:col-span-3 space-y-4 md:sticky md:top-24">
              <div className="bg-white/95 backdrop-blur-xl p-5 sm:p-6 rounded-3xl border border-slate-200/80 shadow-glass space-y-5">
                
                {/* User Card */}
                <div className="flex items-center space-x-3.5 pb-5 border-b border-slate-100">
                  {session.image ? (
                    <img
                      src={session.image}
                      alt={session.name}
                      className="w-12 h-12 rounded-2xl object-cover ring-2 ring-emerald-500/30 shadow-sm"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-900 to-emerald-950 text-amber-300 font-black text-sm flex items-center justify-center shadow-inner">
                      {session.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="overflow-hidden">
                    <h3 className="text-sm font-black text-slate-900 truncate">{session.name}</h3>
                    <p className="text-[11px] text-slate-400 truncate">{session.email}</p>
                    {session.role === 'ADMIN' && (
                      <span className="inline-flex items-center gap-1 mt-1 text-[9px] font-black bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full border border-amber-200">
                        <ShieldCheck className="w-3 h-3 text-amber-700" />
                        ADMINISTRATOR
                      </span>
                    )}
                  </div>
                </div>

                {/* Navigation Items */}
                <nav className="space-y-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center space-x-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold text-slate-600 hover:bg-emerald-50 hover:text-emerald-950 transition group"
                      >
                        <Icon className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 transition-colors shrink-0" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}

                  {session.role === 'ADMIN' && (
                    <div className="pt-2">
                      <Link
                        href="/admin"
                        className="flex items-center space-x-3 px-3.5 py-2.5 rounded-2xl text-xs font-black text-emerald-950 bg-emerald-100/70 hover:bg-emerald-100 transition border border-emerald-200"
                      >
                        <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                        <span>Admin Command Center</span>
                      </Link>
                    </div>
                  )}
                </nav>
              </div>
            </aside>

            {/* Main Content Area (8/9 Cols) */}
            <div className="md:col-span-8 lg:col-span-9">{children}</div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
