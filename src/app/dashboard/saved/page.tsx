import React from 'react';
import Link from 'next/link';
import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { parseJsonArray } from '@/lib/utils';
import { RecipeCard } from '@/components/recipes/RecipeCard';
import { RecipeWithAuthorAndStats } from '@/types';
import { Bookmark, Sparkles, UtensilsCrossed } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default async function SavedRecipesPage() {
  const session = await getSession();
  if (!session) return null;

  const favorites = await prisma.favorite.findMany({
    where: { userId: session.id },
    orderBy: { createdAt: 'desc' },
    include: {
      recipe: {
        include: {
          author: { select: { id: true, name: true, image: true } },
          ratings: true,
          _count: { select: { comments: true, favorites: true, ratings: true } },
        },
      },
    },
  });

  const formattedRecipes: RecipeWithAuthorAndStats[] = favorites
    .filter((f) => f.recipe && f.recipe.status === 'PUBLISHED')
    .map((f) => {
      const r = f.recipe;
      const ratingSum = r.ratings.reduce((acc, curr) => acc + curr.value, 0);
      const avgRating = r.ratings.length > 0 ? parseFloat((ratingSum / r.ratings.length).toFixed(1)) : 0;
      return {
        id: r.id,
        title: r.title,
        description: r.description,
        image: r.image,
        ingredients: parseJsonArray(r.ingredients),
        instructions: parseJsonArray(r.instructions),
        cookingTime: r.cookingTime,
        difficulty: r.difficulty,
        cuisine: r.cuisine,
        category: r.category,
        status: r.status,
        authorId: r.authorId,
        createdAt: r.createdAt.toISOString(),
        updatedAt: r.updatedAt.toISOString(),
        author: r.author,
        _count: r._count,
        avgRating,
        ratingCount: r.ratings.length,
        isFavorited: true,
      };
    });

  return (
    <div className="space-y-6">
      <div className="bg-white/95 backdrop-blur-xl p-6 sm:p-8 rounded-3xl sm:rounded-4xl border border-slate-200/80 shadow-glass flex items-center justify-between">
        <div>
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-800 uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Personal Culinary Vault</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2.5 font-display">
            <Bookmark className="w-6 h-6 text-amber-500" />
            Saved Recipes ({formattedRecipes.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">Your curated collection of favorited gastronomic inspirations.</p>
        </div>
      </div>

      {formattedRecipes.length === 0 ? (
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl sm:rounded-4xl p-16 text-center border border-slate-200/80 shadow-glass space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto shadow-inner">
            <Bookmark className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-black text-slate-900 font-display">No Saved Dishes Yet</h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
            Browse the recipe catalog and click the bookmark button on any recipe to save it here for fast kitchen access.
          </p>
          <Link href="/recipes">
            <Button variant="primary" className="rounded-full font-bold">Explore Full Cookbook</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {formattedRecipes.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      )}
    </div>
  );
}
