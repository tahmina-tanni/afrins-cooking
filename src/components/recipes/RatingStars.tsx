'use client';

import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { rateRecipeAction } from '@/actions/interactions';
import { useRouter } from 'next/navigation';

interface RatingStarsProps {
  recipeId: string;
  initialRating?: number | null;
  avgRating?: number;
  ratingCount?: number;
  readOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const RatingStars: React.FC<RatingStarsProps> = ({
  recipeId,
  initialRating = null,
  avgRating = 0,
  ratingCount = 0,
  readOnly = false,
  size = 'md',
}) => {
  const router = useRouter();
  const [hovered, setHovered] = useState<number | null>(null);
  const [currentRating, setCurrentRating] = useState<number | null>(initialRating);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const starSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const handleRate = async (val: number) => {
    if (readOnly || isSubmitting) return;
    setIsSubmitting(true);

    const res = await rateRecipeAction(recipeId, val);
    setIsSubmitting(false);

    if (res.redirectToLogin) {
      router.push(`/login?callbackUrl=/recipes/${recipeId}`);
      return;
    }

    if (res.success) {
      setCurrentRating(val);
      router.refresh();
    }
  };

  return (
    <div className="flex items-center space-x-1.5">
      <div className="flex items-center space-x-0.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const effectiveRating = hovered ?? currentRating ?? avgRating;
          const isFilled = star <= Math.round(effectiveRating);

          return (
            <button
              key={star}
              type="button"
              disabled={readOnly || isSubmitting}
              onMouseEnter={() => !readOnly && setHovered(star)}
              onMouseLeave={() => !readOnly && setHovered(null)}
              onClick={() => handleRate(star)}
              className={`${readOnly ? 'cursor-default' : 'cursor-pointer hover:scale-125'} transition-all duration-150 focus:outline-none`}
            >
              <Star
                className={`${starSizes[size]} ${
                  isFilled
                    ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.5)]'
                    : 'text-slate-200 fill-slate-100'
                }`}
              />
            </button>
          );
        })}
      </div>

      {readOnly && (
        <span className="text-xs font-black text-slate-800 flex items-center gap-0.5">
          <span>{avgRating > 0 ? avgRating.toFixed(1) : '5.0'}</span>
          {ratingCount > 0 && <span className="text-slate-400 font-normal text-[10px]">({ratingCount})</span>}
        </span>
      )}
    </div>
  );
};
