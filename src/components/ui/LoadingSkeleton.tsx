import React from 'react';

export const RecipeCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm animate-pulse">
      <div className="h-56 bg-slate-200/80 w-full" />
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="h-4 bg-emerald-100/70 rounded-full w-1/4" />
          <div className="h-4 bg-amber-100/70 rounded-full w-1/5" />
        </div>
        <div className="h-6 bg-slate-200 rounded-lg w-3/4" />
        <div className="space-y-1.5">
          <div className="h-3.5 bg-slate-200/70 rounded w-full" />
          <div className="h-3.5 bg-slate-200/70 rounded w-2/3" />
        </div>
        <div className="pt-4 flex items-center justify-between border-t border-slate-100">
          <div className="flex items-center space-x-2.5">
            <div className="w-7 h-7 rounded-full bg-slate-200" />
            <div className="h-3.5 bg-slate-200 rounded w-20" />
          </div>
          <div className="h-4 bg-slate-200 rounded w-14" />
        </div>
      </div>
    </div>
  );
};

export const RecipeGridSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <RecipeCardSkeleton key={i} />
      ))}
    </div>
  );
};
