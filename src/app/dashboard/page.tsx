import React from 'react';
import Link from 'next/link';
import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { Button } from '@/components/ui/Button';
import { RecipeCard } from '@/components/recipes/RecipeCard';
import { ChefHat, Bookmark, PlusCircle, Star, UtensilsCrossed, ArrowRight, Sparkles, TrendingUp, Heart } from 'lucide-react';
import { parseJsonArray } from '@/lib/utils';
import { RecipeWithAuthorAndStats } from '@/types';

export default async function DashboardOverviewPage() {
  const session = await getSession();
  if (!session) return null;

  const [uploadedCount, savedCount, myRecentRecipes] = await Promise.all([
    prisma.recipe.count({ where: { authorId: session.id } }),
    prisma.favorite.count({ where: { userId: session.id } }),
    prisma.recipe.findMany({
      where: { authorId: session.id },
      take: 3,
      orderBy: { createdAt: 'desc' },
      include: {
        author: { select: { id: true, name: true, image: true } },
        ratings: true,
        _count: { select: { comments: true, favorites: true, ratings: true } },
      },
    }),
  ]);

  const formattedRecipes: RecipeWithAuthorAndStats[] = myRecentRecipes.map((r) => {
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
      isFavorited: false,
    };
  });

  return (
    <div className="space-y-8">
      {/* Welcome Banner Bento */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950 rounded-3xl sm:rounded-4xl p-8 text-white shadow-xl border border-emerald-900/40 relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="absolute -top-10 -right-10 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="space-y-2 text-center sm:text-left relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Chef Atelier Workspace</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white">
            Welcome, {session.name}! 👋
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm font-normal max-w-lg leading-relaxed">
            Manage your published recipes, view community ratings, and create culinary dishes for the world to cook.
          </p>
        </div>

        <Link href="/dashboard/create" className="shrink-0 relative z-10">
          <Button variant="gold" size="md" icon={<PlusCircle className="w-4 h-4 text-slate-950" />} className="rounded-2xl font-bold shadow-lg">
            Create Recipe
          </Button>
        </Link>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white/95 backdrop-blur-xl p-6 rounded-3xl border border-slate-200/80 shadow-glass flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[11px] font-black text-slate-400 uppercase tracking-wider">Uploaded Recipes</p>
            <p className="text-3xl font-black text-slate-900 font-display">{uploadedCount}</p>
            <p className="text-[10px] text-emerald-800 font-bold">Published &amp; drafts</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-100 flex items-center justify-center shadow-sm">
            <UtensilsCrossed className="w-7 h-7 text-emerald-700" />
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-xl p-6 rounded-3xl border border-slate-200/80 shadow-glass flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[11px] font-black text-slate-400 uppercase tracking-wider">Saved Bookmarks</p>
            <p className="text-3xl font-black text-slate-900 font-display">{savedCount}</p>
            <p className="text-[10px] text-amber-800 font-bold">Curated dishes</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-800 border border-amber-100 flex items-center justify-center shadow-sm">
            <Bookmark className="w-7 h-7 text-amber-600" />
          </div>
        </div>
      </div>

      {/* Recent Recipes Grid */}
      <div className="bg-white/95 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-glass space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-black text-slate-900 font-display">Your Recent Recipes</h2>
            <p className="text-xs text-slate-400">Latest creations from your kitchen</p>
          </div>
          <Link href="/dashboard/recipes" className="text-xs font-bold text-emerald-800 hover:text-emerald-950">
            View All ({uploadedCount}) →
          </Link>
        </div>

        {formattedRecipes.length === 0 ? (
          <div className="text-center py-12 space-y-3 text-slate-400 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
            <UtensilsCrossed className="w-10 h-10 mx-auto text-slate-300" />
            <p className="text-xs font-bold text-slate-700">You haven&apos;t published any dishes yet.</p>
            <Link href="/dashboard/create">
              <Button variant="outline" size="sm">
                Publish Your First Recipe
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {formattedRecipes.map((r) => (
              <RecipeCard key={r.id} recipe={r} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
