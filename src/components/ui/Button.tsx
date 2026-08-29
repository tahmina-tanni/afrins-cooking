import React from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'dark' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  icon,
  disabled,
  type = 'button',
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] cursor-pointer tracking-tight';

  const variants = {
    primary:
      'bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white shadow-md shadow-emerald-700/20 hover:shadow-lg hover:shadow-emerald-600/30 border border-emerald-500/30 focus:ring-emerald-500',
    secondary:
      'bg-slate-900 hover:bg-slate-800 text-white shadow-sm hover:shadow border border-slate-800 focus:ring-slate-700',
    outline:
      'border border-slate-200/90 bg-white/80 backdrop-blur-sm hover:bg-slate-50 text-slate-800 shadow-sm hover:border-emerald-300 focus:ring-emerald-400',
    ghost:
      'bg-transparent text-slate-600 hover:bg-emerald-50 hover:text-emerald-800 focus:ring-emerald-300',
    danger:
      'bg-rose-600 hover:bg-rose-700 text-white shadow-sm hover:shadow-md hover:shadow-rose-600/20 focus:ring-rose-500',
    dark:
      'bg-slate-950 hover:bg-slate-900 text-slate-100 border border-slate-800 shadow-sm focus:ring-slate-600',
    gold:
      'bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 font-bold shadow-md shadow-amber-500/20 border border-amber-400/30 focus:ring-amber-500',
  };

  const sizes = {
    sm: 'px-3.5 py-1.5 text-xs gap-1.5 rounded-lg',
    md: 'px-5 py-2.5 text-xs sm:text-sm gap-2 rounded-xl',
    lg: 'px-6 py-3 text-sm sm:text-base gap-2.5 rounded-2xl font-semibold',
  };

  return (
    <button
      type={type}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : icon ? (
        <span className="shrink-0">{icon}</span>
      ) : null}
      {children}
    </button>
  );
};
