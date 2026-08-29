'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { UserSession } from '@/types';
import { logoutAction } from '@/actions/auth';
import {
  ChefHat,
  PlusCircle,
  LayoutDashboard,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  BookOpen,
  Bookmark,
  Sparkles,
  UtensilsCrossed,
  User,
  ChevronDown
} from 'lucide-react';

interface NavbarProps {
  user?: UserSession | null;
}

export const Navbar: React.FC<NavbarProps> = ({ user }) => {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleLogout = async () => {
    await logoutAction();
    setIsProfileDropdownOpen(false);
    router.push('/');
    router.refresh();
  };

  const navLinks = [
    { label: 'Discover', href: '/' },
    { label: 'Cookbook', href: '/recipes' },
    { label: 'Collections', href: '/categories' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-xl border-b border-slate-200/90 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between gap-4 sm:gap-6">
          
          {/* Brand Logo */}
          <Link href="/" className="flex items-center space-x-3 group shrink-0">
            <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-900 flex items-center justify-center text-white shadow-md shadow-emerald-700/20 group-hover:scale-105 transition-transform duration-300">
              <UtensilsCrossed className="w-5 h-5 text-amber-300 group-hover:rotate-12 transition-transform duration-300" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full border-2 border-white animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors font-display leading-tight flex items-center gap-1.5">
                Afrin&apos;s Cooking
              </span>
              <span className="text-[10px] font-black tracking-widest text-emerald-800 uppercase flex items-center gap-1">
                
                <span className="w-1 h-1 rounded-full bg-amber-500" />
                <span className="text-slate-400 font-semibold">Studio</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-100/90 p-1.5 rounded-full border border-slate-200/80">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-5 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                    active
                      ? 'bg-white text-emerald-950 shadow-sm font-black'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-white/60 font-semibold'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons / User Menu */}
          <div className="hidden md:flex items-center space-x-3 shrink-0">
            {user ? (
              <div className="relative flex items-center space-x-3">
                <Link
                  href="/dashboard/create"
                  className="inline-flex items-center space-x-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-4.5 py-2.5 rounded-full shadow-md shadow-emerald-800/20 transition group"
                >
                  <PlusCircle className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300 text-amber-300" />
                  <span>Publish Recipe</span>
                </Link>

                {/* Profile Dropdown Toggle */}
                <div className="relative">
                  <button
                    onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                    className="flex items-center space-x-2.5 p-1.5 pr-3.5 rounded-full hover:bg-slate-100 transition border border-slate-200 bg-white shadow-sm cursor-pointer"
                  >
                    {user.image ? (
                      <img
                        src={user.image}
                        alt={user.name}
                        className="w-8 h-8 rounded-full object-cover ring-2 ring-emerald-500/20"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-slate-900 text-amber-300 flex items-center justify-center font-black text-xs shadow-inner">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <span className="text-xs font-bold text-slate-800 max-w-[110px] truncate">
                      {user.name}
                    </span>
                    <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isProfileDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Profile Dropdown Menu */}
                  {isProfileDropdownOpen && (
                    <div className="absolute right-0 top-full mt-2.5 w-64 bg-white rounded-3xl shadow-2xl border border-slate-200 p-2 z-50 transition-all">
                      <div className="px-4 py-3 bg-slate-50 rounded-2xl mb-1 border border-slate-100">
                        <p className="text-[10px] font-black text-emerald-800 uppercase tracking-widest">Signed in as</p>
                        <p className="text-xs font-black text-slate-900 truncate mt-0.5">{user.name}</p>
                        <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                        {user.role === 'ADMIN' && (
                          <div className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-900 border border-amber-300">
                            <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
                            <span>System Administrator</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-0.5">
                        <Link
                          href="/dashboard"
                          onClick={() => setIsProfileDropdownOpen(false)}
                          className="flex items-center space-x-3 px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-950 rounded-xl transition"
                        >
                          <LayoutDashboard className="w-4 h-4 text-emerald-700" />
                          <span>Creator Studio</span>
                        </Link>

                        <Link
                          href="/dashboard/recipes"
                          onClick={() => setIsProfileDropdownOpen(false)}
                          className="flex items-center space-x-3 px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-950 rounded-xl transition"
                        >
                          <BookOpen className="w-4 h-4 text-emerald-700" />
                          <span>My Kitchen Recipes</span>
                        </Link>

                        <Link
                          href="/dashboard/saved"
                          onClick={() => setIsProfileDropdownOpen(false)}
                          className="flex items-center space-x-3 px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-950 rounded-xl transition"
                        >
                          <Bookmark className="w-4 h-4 text-amber-500" />
                          <span>Saved Bookmarks</span>
                        </Link>

                        {user.role === 'ADMIN' && (
                          <Link
                            href="/admin"
                            onClick={() => setIsProfileDropdownOpen(false)}
                            className="flex items-center space-x-3 px-3.5 py-2.5 text-xs font-black text-emerald-950 bg-emerald-100/70 hover:bg-emerald-100 rounded-xl transition border border-emerald-200"
                          >
                            <ShieldCheck className="w-4 h-4 text-emerald-700" />
                            <span>Admin Command Center</span>
                          </Link>
                        )}
                      </div>

                      <div className="border-t border-slate-100 my-1.5" />

                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-3 px-3.5 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 text-rose-500" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  href="/login"
                  className="text-xs font-bold text-slate-700 hover:text-slate-950 px-4 py-2 transition"
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-4.5 py-2.5 rounded-full shadow-sm transition"
                >
                  Join Kitchen
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white p-5 space-y-4 shadow-2xl">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold ${
                  isActive(link.href)
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="border-t border-slate-100 pt-3">
            {user ? (
              <div className="space-y-2">
                <div className="flex items-center space-x-3 px-3 py-2 bg-slate-100 rounded-2xl">
                  <div className="w-8 h-8 rounded-full bg-emerald-800 text-white flex items-center justify-center font-bold text-xs">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-xs font-bold text-slate-900 truncate">{user.name}</p>
                    <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
                  </div>
                </div>

                <Link
                  href="/dashboard/create"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-2 text-xs font-bold bg-emerald-700 text-white px-4 py-2.5 rounded-2xl justify-center shadow-sm"
                >
                  <PlusCircle className="w-4 h-4 text-amber-300" />
                  <span>Publish Recipe</span>
                </Link>

                <Link
                  href="/dashboard"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  <LayoutDashboard className="w-4 h-4 text-emerald-700" />
                  <span>Creator Studio</span>
                </Link>

                {user.role === 'ADMIN' && (
                  <Link
                    href="/admin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold text-emerald-950 bg-emerald-100"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    <span>Admin Command Center</span>
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 cursor-pointer"
                >
                  <LogOut className="w-4 h-4 text-rose-500" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-center text-xs font-bold text-slate-700 border border-slate-200 py-2.5 rounded-2xl hover:bg-slate-100"
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-center text-xs font-bold text-white bg-emerald-700 py-2.5 rounded-2xl shadow-sm"
                >
                  Join Kitchen
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
