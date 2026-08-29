'use client';

import React, { useState } from 'react';
import { Bookmark } from 'lucide-react';
import { toggleFavoriteAction } from '@/actions/interactions';
import { useRouter } from 'next/navigation';

interface FavoriteButtonProps {
  recipeId: string;
  initialFavorited?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const FavoriteButton: React.FC<FavoriteButtonProps> = ({
  recipeId,
  initialFavorited = false,
  className = '',
  size = 'md',
}) => {
  const router = useRouter();
  const [isFavorited, setIsFavorited] = useState(initialFavorited);
  const [isLoading, setIsLoading] = useState(false);

  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isLoading) return;
    setIsLoading(true);

    const res = await toggleFavoriteAction(recipeId);
    setIsLoading(false);

    if (res.redirectToLogin) {
      router.push(`/login?callbackUrl=/recipes/${recipeId}`);
      return;
    }

    if (res.success && typeof res.isFavorited === 'boolean') {
      setIsFavorited(res.isFavorited);
      router.refresh();
    }
  };

  return (
    <button
      onClick={handleToggle}
      disabled={isLoading}
      title={isFavorited ? 'Remove from Saved' : 'Save Dish to Cookbook'}
      className={`p-2 rounded-full backdrop-blur-md transition-all duration-300 shadow-md cursor-pointer ${
        isFavorited
          ? 'bg-amber-400 text-slate-950 hover:bg-amber-300 scale-110 shadow-amber-400/30'
          : 'bg-slate-950/60 text-white hover:bg-slate-950/90 hover:scale-105 border border-white/10'
      } ${className}`}
    >
      <Bookmark
        className={`${iconSizes[size]} ${
          isFavorited ? 'fill-slate-950 text-slate-950' : 'text-white'
        }`}
      />
    </button>
  );
};
