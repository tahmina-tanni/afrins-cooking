import React from 'react';
import Link from 'next/link';
import { getSession } from '@/lib/auth';
import { getRecipesAction } from '@/actions/recipes';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { RecipeCard } from '@/components/recipes/RecipeCard';
import { Button } from '@/components/ui/Button';
import { Search, SlidersHorizontal, UtensilsCrossed, RotateCcw, PlusCircle, Sparkles, Filter } from 'lucide-react';

interface RecipesPageProps {
  searchParams: {
    search?: string;
    category?: string;
    cuisine?: string;
    difficulty?: string;
    maxCookingTime?: string;
    sortBy?: 'newest' | 'rating' | 'quickest';
  };
}

export default async function RecipesPage({ searchParams }: RecipesPageProps) {
  const session = await getSession();

  const filters = {
    search: searchParams.search || '',
    category: searchParams.category || 'All',
    cuisine: searchParams.cuisine || 'All',
    difficulty: searchParams.difficulty || 'All',
    maxCookingTime: searchParams.maxCookingTime ? parseInt(searchParams.maxCookingTime, 10) : 0,
    sortBy: searchParams.sortBy || 'newest',
  };

  const { recipes, total, categories, cuisines } = await getRecipesAction(filters);

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC]">
      <Navbar user={session} />

      <main className="flex-grow py-8 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200/80 pb-8">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-black border border-emerald-200">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>The Culinary Archive</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-display">
                Handcrafted Cookbook <span className="text-slate-400 font-normal text-2xl sm:text-4xl">({total})</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 max-w-xl font-normal">
                Explore tried and tested dishes curated by Tahmina Tanni and our passionate community of home chefs.
              </p>
            </div>

            <Link href="/dashboard/create">
              <Button variant="primary" size="md" icon={<PlusCircle className="w-4 h-4 text-amber-300" />} className="rounded-full font-bold">
                Submit Your Recipe
              </Button>
            </Link>
          </div>

          {/* Luxury Filter Deck */}
          <div className="bg-white/90 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-glass space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <Filter className="w-4 h-4 text-emerald-600" />
                Filter &amp; Discover Dishes
              </span>
              <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                <span>Showing {recipes.length} of {total} dishes</span>
              </div>
            </div>

            <form action="/recipes" method="GET" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {/* Search Bar */}
              <div className="relative sm:col-span-2">
                <Search className="w-4 h-4 absolute left-4 top-3 text-slate-400" />
                <input
                  type="text"
                  name="search"
                  defaultValue={filters.search}
                  placeholder="Search recipes, ingredients, spices..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 text-xs focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 text-slate-900 font-semibold"
                />
              </div>

              {/* Category Filter */}
              <div>
                <select
                  name="category"
                  defaultValue={filters.category}
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-white text-xs focus:outline-none focus:border-emerald-500 font-bold text-slate-800"
                >
                  <option value="All">All Categories</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Difficulty Filter */}
              <div>
                <select
                  name="difficulty"
                  defaultValue={filters.difficulty}
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-white text-xs focus:outline-none focus:border-emerald-500 font-bold text-slate-800"
                >
                  <option value="All">All Difficulties</option>
                  <option value="EASY">Easy (Everyday)</option>
                  <option value="MEDIUM">Medium (Intermediate)</option>
                  <option value="HARD">Hard (Master Chef)</option>
                </select>
              </div>

              {/* Sort By */}
              <div>
                <select
                  name="sortBy"
                  defaultValue={filters.sortBy}
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-500 font-black bg-slate-100 text-slate-900"
                >
                  <option value="newest">Sort: Newest</option>
                  <option value="rating">Sort: Top Rated</option>
                  <option value="quickest">Sort: Quickest</option>
                </select>
              </div>

              {/* Submit & Reset Row */}
              <div className="sm:col-span-2 lg:col-span-5 flex items-center justify-between pt-3 border-t border-slate-100">
                <div className="flex flex-wrap gap-1.5 items-center">
                  <span className="text-[11px] font-bold text-slate-400 mr-1">Quick Select:</span>
                  {['Breakfast', 'Dinner', 'Dessert', 'Quick Meals'].map((cat) => (
                    <Link
                      key={cat}
                      href={`/recipes?category=${encodeURIComponent(cat)}`}
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-full border transition ${
                        filters.category === cat
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
                <div className="flex items-center space-x-2">
                  <Link href="/recipes">
                    <Button type="button" variant="ghost" size="sm" icon={<RotateCcw className="w-3 h-3" />}>
                      Reset
                    </Button>
                  </Link>
                  <Button type="submit" variant="primary" size="sm" className="font-bold">
                    Apply Filters
                  </Button>
                </div>
              </div>
            </form>
          </div>

          {/* Recipes Grid */}
          {recipes.length === 0 ? (
            <div className="bg-white rounded-3xl p-16 text-center border border-slate-200 shadow-sm space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                <UtensilsCrossed className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-slate-900 font-display">No Recipes Found</h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
                No recipes matched your search criteria. Try adjusting keywords or clear the filter query.
              </p>
              <Link href="/recipes">
                <Button variant="outline" size="sm">
                  Clear All Filters
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {recipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}
