import React from 'react';
import Link from 'next/link';
import { ShieldAlert, Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function AccessDeniedPage() {
  return (
    <div className="min-h-screen bg-[#090D16] text-white flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full text-center space-y-6 bg-slate-900/90 p-8 sm:p-10 rounded-3xl sm:rounded-4xl border border-slate-800 shadow-2xl backdrop-blur-xl relative z-10">
        <div className="w-16 h-16 rounded-2xl bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/20 shadow-inner">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white font-display">Restricted Zone</h1>
          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
            You do not possess the required administrator credentials to enter the Studio Command Deck.
          </p>
        </div>

        <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/" className="w-full sm:w-auto">
            <Button variant="primary" size="sm" className="w-full font-bold" icon={<Home className="w-4 h-4" />}>
              Return Home
            </Button>
          </Link>
          <Link href="/dashboard" className="w-full sm:w-auto">
            <Button variant="outline" size="sm" className="text-slate-300 border-slate-700 bg-slate-800/80 hover:bg-slate-800 w-full font-bold">
              Creator Studio
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
