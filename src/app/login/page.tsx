'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { loginAction } from '@/actions/auth';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { UtensilsCrossed, Lock, Mail, AlertCircle, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';
  const urlError = searchParams.get('error');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(
    urlError === 'suspended' ? 'Your account has been suspended. Please contact the studio team.' : ''
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setIsLoading(true);
    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);

    const res = await loginAction(formData);
    setIsLoading(false);

    if (res.error) {
      setError(res.error);
    } else if (res.success && res.user) {
      if (res.user.role === 'ADMIN' && callbackUrl === '/') {
        router.push('/admin');
      } else {
        router.push(callbackUrl);
      }
      router.refresh();
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-xl py-8 px-6 sm:px-10 shadow-glass rounded-3xl sm:rounded-4xl border border-slate-200/80 space-y-6">
      {error && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <p className="text-xs font-bold text-rose-700 leading-relaxed">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email Address"
          type="email"
          placeholder="your.email@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          icon={<Mail className="w-4 h-4" />}
          required
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          icon={<Lock className="w-4 h-4" />}
          required
        />

        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full font-black rounded-2xl shadow-lg shadow-emerald-700/20"
            isLoading={isLoading}
            icon={<ArrowRight className="w-4 h-4 text-amber-300" />}
          >
            Sign In to Studio
          </Button>
        </div>
      </form>

      <div className="text-center pt-4 border-t border-slate-100">
        <p className="text-xs text-slate-500 font-medium">
          New to the kitchen?{' '}
          <Link href="/register" className="font-bold text-emerald-700 hover:text-emerald-900 underline underline-offset-2">
            Join the Community
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md space-y-4 text-center relative z-10">
        <Link href="/" className="inline-flex items-center space-x-3 group">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-800 flex items-center justify-center text-white shadow-lg shadow-emerald-800/30 group-hover:scale-105 transition-transform duration-300">
            <UtensilsCrossed className="w-6 h-6 text-amber-300" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-2xl font-black text-slate-900 tracking-tight font-display">
              Afrin&apos;s Cooking
            </span>
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-800">
              Tahmina Tanni Studio
            </span>
          </div>
        </Link>
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Member Authentication
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Access your custom cookbook, private bookmarks, and kitchen notes.
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <Suspense
          fallback={
            <div className="bg-white py-12 px-6 text-center text-slate-400 rounded-3xl shadow-sm border border-slate-200">
              Loading security node...
            </div>
          }
        >
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
