import React from 'react';
import Link from 'next/link';
import { RecipeWithAuthorAndStats } from '@/types';
import { RatingStars } from './RatingStars';
import { FavoriteButton } from './FavoriteButton';
import { Clock, ArrowUpRight, Sparkles, ChefHat } from 'lucide-react';

interface RecipeCardProps {
  recipe: RecipeWithAuthorAndStats;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  const difficultyConfig = {
    EASY: { label: 'Easy', dot: 'bg-emerald-400', badge: 'bg-emerald-950/80 text-emerald-300 border-emerald-800/60' },
    MEDIUM: { label: 'Medium', dot: 'bg-amber-400', badge: 'bg-amber-950/80 text-amber-300 border-amber-800/60' },
    HARD: { label: 'Chef Master', dot: 'bg-rose-400', badge: 'bg-rose-950/80 text-rose-300 border-rose-800/60' },
  };

  const diff = difficultyConfig[recipe.difficulty] || difficultyConfig.EASY;

  return (
    <div className="group relative bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl hover:shadow-emerald-900/10 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      {/* Image Container with 16:10 ratio */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {/* Soft Multi-Stop Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

        {/* Top Category & Bookmark Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between">
          <span className="px-3 py-1 text-[10px] font-black tracking-widest uppercase bg-slate-950/70 backdrop-blur-md text-slate-100 rounded-full border border-white/10 shadow-sm">
            {recipe.category}
          </span>
          <FavoriteButton recipeId={recipe.id} initialFavorited={recipe.isFavorited} size="sm" />
        </div>

        {/* Bottom Image HUD (Time & Difficulty) */}
        <div className="absolute bottom-3 left-3.5 right-3.5 z-10 flex items-center justify-between text-white text-xs font-medium">
          <span className="flex items-center gap-1.5 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold border border-white/10">
            <Clock className="w-3 h-3 text-amber-300" />
            <span>{recipe.cookingTime} mins</span>
          </span>
          <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${diff.badge}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${diff.dot} animate-pulse`} />
            <span>{diff.label}</span>
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between space-y-4">
        <div className="space-y-2">
          {/* Cuisine & Rating Header */}
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-widest text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
              {recipe.cuisine}
            </span>
            <RatingStars
              recipeId={recipe.id}
              avgRating={recipe.avgRating}
              ratingCount={recipe.ratingCount}
              readOnly
              size="sm"
            />
          </div>

          {/* Recipe Title */}
          <Link href={`/recipes/${recipe.id}`} className="block group/title">
            <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover/title:text-emerald-800 transition-colors line-clamp-1 font-display">
              {recipe.title}
            </h3>
          </Link>

          {/* Excerpt */}
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed font-normal">
            {recipe.description}
          </p>
        </div>

        {/* Bottom Author Row & Action */}
        <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            {recipe.author?.image ? (
              <img
                src={recipe.author.image}
                alt={recipe.author.name}
                className="w-6 h-6 rounded-full object-cover ring-1 ring-emerald-500/30"
              />
            ) : (
              <div className="w-6 h-6 rounded-full bg-slate-900 text-amber-300 flex items-center justify-center text-[10px] font-bold">
                {recipe.author?.name?.charAt(0) || 'C'}
              </div>
            )}
            <span className="text-xs font-semibold text-slate-700 truncate max-w-[110px]">
              {recipe.author?.name || 'Tahmina Tanni'}
            </span>
          </div>

          <Link
            href={`/recipes/${recipe.id}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:text-emerald-950 bg-emerald-50 hover:bg-emerald-100/80 px-2.5 py-1 rounded-lg transition"
          >
            <span>View Dish</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
