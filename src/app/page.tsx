import React from 'react';
import Link from 'next/link';
import { getSession } from '@/lib/auth';
import { getRecipesAction } from '@/actions/recipes';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { RecipeCard } from '@/components/recipes/RecipeCard';
import { Button } from '@/components/ui/Button';
import {
  Search,
  Sparkles,
  ChefHat,
  Bookmark,
  ArrowRight,
  Heart,
  Star,
  Flame,
  Clock,
  CheckCircle2,
  UtensilsCrossed,
  ArrowUpRight,
  Compass,
  Award,
  Zap,
  TrendingUp
} from 'lucide-react';

export default async function HomePage() {
  const session = await getSession();
  const { recipes } = await getRecipesAction({ limit: 12, sortBy: 'newest' });

  // Top featured recipes (highest rated)
  const featuredRecipes = [...recipes].sort((a, b) => b.avgRating - a.avgRating).slice(0, 6);
  const latestRecipes = recipes.slice(0, 6);

  const categories = [
    { 
      title: 'Artisan Breakfast', 
      slug: 'Breakfast',
      count: '95+ Dishes', 
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
      badge: 'Morning Prep'
    },
    { 
      title: 'Heritage Traditional', 
      slug: 'Dinner',
      count: '150+ Dishes', 
      image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=80',
      badge: 'Slow Cook'
    },
    { 
      title: 'Fresh Lunch Bowls', 
      slug: 'Lunch',
      count: '120+ Dishes', 
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
      badge: 'Nutrient Rich'
    },
    { 
      title: 'Signature Dinners', 
      slug: 'Dinner',
      count: '180+ Dishes', 
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
      badge: 'Chef Master'
    },
    { 
      title: 'Gourmet Desserts', 
      slug: 'Dessert',
      count: '80+ Dishes', 
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
      badge: 'Sweet Art'
    },
    { 
      title: '15-Min Quick Meals', 
      slug: 'Quick Meals',
      count: '110+ Dishes', 
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80',
      badge: 'Express'
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC]">
      <Navbar user={session} />

      <main className="flex-grow space-y-20 sm:space-y-28 pb-24 pt-8 sm:pt-10">
        {/* 1. DYNAMIC BENTO-HERO SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl sm:rounded-4xl bg-gradient-to-br from-slate-900 via-slate-950 to-[#03231a] p-8 sm:p-14 lg:p-16 text-white overflow-hidden shadow-2xl border border-emerald-900/30">
            {/* Background Glows & Accents */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute inset-0 dot-pattern opacity-10 pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              
              {/* Left Column: Editorial Headline & Search */}
              <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
                
                {/* Culinary Badge */}
                <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs font-bold shadow-inner">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>The Private Atelier of Tahmina Tanni</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                </div>

                {/* Hero Title */}
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] font-display">
                  Authentic Food, <br />
                  <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-transparent italic">
                    Pure Gastronomy.
                  </span>
                </h1>

                {/* Subtitle */}
                <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                  Step into <strong>Afrin&apos;s Cooking</strong> — where treasured heritage recipes meet exact kitchen-tested ratios, aromatic spices, and a passionate culinary collective.
                </p>

                {/* Hero Search Box */}
                <form action="/recipes" method="GET" className="max-w-xl mx-auto lg:mx-0 flex items-center bg-white/10 backdrop-blur-xl p-2 rounded-2xl sm:rounded-full border border-white/20 shadow-2xl focus-within:border-emerald-400 focus-within:ring-4 focus-within:ring-emerald-500/20 transition duration-300">
                  <div className="flex items-center pl-4 text-emerald-300">
                    <Search className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    name="search"
                    placeholder="Search by ingredient, cuisine, dish or spice..."
                    className="w-full px-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-400 bg-transparent focus:outline-none font-medium"
                  />
                  <Button type="submit" variant="primary" size="md" className="rounded-full shrink-0 font-bold">
                    Explore
                  </Button>
                </form>

                {/* Trend Pills */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs text-slate-400">
                  <span className="font-bold text-amber-300 flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Trending:
                  </span>
                  {['Shahi Kacchi Biryani', 'Rosemary Lamb Chops', 'Tiramisu Parfait', 'Aromatic Chicken Roast'].map((item) => (
                    <Link
                      key={item}
                      href={`/recipes?search=${encodeURIComponent(item)}`}
                      className="px-3 py-1 rounded-full bg-slate-800/80 hover:bg-emerald-950/80 text-slate-300 hover:text-emerald-300 border border-slate-700/80 hover:border-emerald-500/40 text-[11px] font-semibold transition"
                    >
                      {item}
                    </Link>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                  <Link href="/recipes">
                    <Button variant="primary" size="lg" icon={<ArrowRight className="w-4 h-4" />}>
                      Explore Full Cookbook
                    </Button>
                  </Link>
                  <Link href={session ? "/dashboard/create" : "/register"}>
                    <Button variant="outline" size="lg" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                      {session ? "Submit a Recipe" : "Join the Community"}
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Right Column: Hero Bento Showcase Card */}
              <div className="lg:col-span-5 relative flex justify-center">
                <div className="relative w-full max-w-md">
                  
                  {/* Main Signature Dish Glass Tile */}
                  <div className="relative h-[400px] sm:h-[460px] w-full rounded-3xl sm:rounded-4xl overflow-hidden shadow-2xl border border-white/15 group">
                    <img
                      src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80"
                      alt="Signature Dish"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                    {/* Top Floating Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-amber-400 text-slate-950 shadow-md">
                        ★ Chef&apos;s Masterpiece
                      </span>
                    </div>

                    {/* Bottom Metadata Card */}
                    <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-emerald-600 text-white">
                          Continental
                        </span>
                        <span className="text-[11px] text-amber-300 font-bold flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> 25 Mins
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black font-display leading-tight text-white">
                        Rosemary Garlic Glazed Lamb Cutlets
                      </h3>
                      <p className="text-xs text-slate-300">
                        Curated by Tahmina Tanni • Tested with pan-seared garlic butter reduction
                      </p>
                    </div>
                  </div>

                  {/* Floating Telemetry Pill */}
                  <div className="absolute -bottom-5 -left-5 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-2xl border border-slate-200 hidden sm:flex items-center space-x-3 animate-float">
                    <img
                      src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=150&q=80"
                      alt="Tahmina Tanni"
                      className="w-11 h-11 rounded-xl object-cover ring-2 ring-emerald-500"
                    />
                    <div>
                      <p className="text-xs font-black text-slate-900">Farjana Afrin</p>
                      <p className="text-[10px] text-emerald-800 font-bold flex items-center gap-1">
                        <Award className="w-3 h-3 text-emerald-600" />
                        Founder &amp; Executive Chef
                      </p>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 2. CULINARY CATEGORIES BENTO GRID */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Menu Directory
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display mt-2">
                What are you craving today?
              </h2>
            </div>
            <Link href="/categories" className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 transition">
              <span>View All Collections</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.title}
                href={`/recipes?category=${encodeURIComponent(cat.slug)}`}
                className="group relative bg-white rounded-3xl overflow-hidden border border-slate-200/80 p-3.5 flex flex-col items-center text-center shadow-sm hover:shadow-xl hover:shadow-emerald-900/10 hover:-translate-y-1 transition duration-300"
              >
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-3.5 bg-slate-100">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <span className="absolute top-2 left-2 text-[9px] font-black uppercase tracking-wider bg-slate-950/70 backdrop-blur-md text-amber-300 px-2 py-0.5 rounded-md">
                    {cat.badge}
                  </span>
                </div>
                <h3 className="text-xs font-black text-slate-900 group-hover:text-emerald-800 transition line-clamp-1">
                  {cat.title}
                </h3>
                <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{cat.count}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. FEATURED CHEF SELECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 border-b border-slate-200 pb-5">
            <div>
              <div className="flex items-center space-x-2 text-amber-500 font-bold text-xs uppercase tracking-wider mb-1">
                <Flame className="w-4 h-4 text-amber-500" />
                <span>Chef Selected &amp; Tested</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
                Featured Gourmet Dishes
              </h2>
            </div>
            <Link href="/recipes">
              <Button variant="outline" size="sm">
                View Full Catalog →
              </Button>
            </Link>
          </div>

          {featuredRecipes.length === 0 ? (
            <div className="text-center py-16 text-slate-400 bg-white rounded-3xl border border-slate-200">
              <ChefHat className="w-12 h-12 mx-auto text-slate-300 mb-3" />
              <p className="text-sm font-bold text-slate-700">No dishes submitted yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          )}
        </section>

        {/* 4. TAHMINA'S PHILOSOPHY & KITCHEN CODE */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-emerald-950 via-slate-950 to-slate-900 rounded-3xl sm:rounded-4xl p-8 sm:p-14 text-white relative overflow-hidden shadow-2xl border border-emerald-900/40">
            {/* Background Glow */}
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              
              <div className="lg:col-span-4 flex justify-center">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=500&q=80"
                    alt="Chef Tahmina Tanni"
                    className="w-52 h-52 sm:w-64 sm:h-64 rounded-3xl object-cover ring-4 ring-emerald-500/30 shadow-2xl"
                  />
                  <div className="absolute -bottom-3 -right-3 bg-amber-400 text-slate-950 p-2.5 rounded-2xl shadow-lg font-black text-xs">
                    ★ 100% Tested
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
                <span className="text-xs font-black text-amber-400 uppercase tracking-widest bg-amber-400/10 border border-amber-400/20 px-3 py-1 rounded-full">
                  The Kitchen Philosophy
                </span>

                <h2 className="text-2xl sm:text-4xl font-black font-display text-white leading-snug">
                  &ldquo;A recipe isn&apos;t just instructions — it is heritage, emotion, and love shared around the dining table.&rdquo;
                </h2>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-xl font-normal">
                  Founded by <strong>Tahmina Tanni</strong>, Afrin&apos;s Cooking was built to eliminate guesswork from gourmet cooking. Every single recipe is tested with exact spice measurements and foolproof steps.
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-3 text-slate-300 text-xs font-bold">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Exact Gram Ratios</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Authentic Whole Spices</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Active Community Cooks</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 5. LATEST DISHES FROM THE STOVE */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 border-b border-slate-200 pb-5">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Fresh From The Oven
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display mt-2">
                Latest Additions
              </h2>
            </div>
            <Link href="/recipes">
              <Button variant="outline" size="sm">
                Explore Full Cookbook →
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </section>

        {/* 6. CALL TO ACTION BANNER */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-emerald-700 via-emerald-800 to-teal-900 rounded-3xl sm:rounded-4xl p-8 sm:p-14 text-white shadow-2xl border border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center md:text-left max-w-xl">
              <h2 className="text-2xl sm:text-4xl font-black font-display leading-tight">
                Have a Secret Family Recipe to Share?
              </h2>
              <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed font-normal">
                Join Tahmina Tanni&apos;s culinary community. Publish your recipes, upload photos, and inspire cooks worldwide.
              </p>
            </div>
            <div className="shrink-0 flex items-center gap-3">
              <Link href={session ? "/dashboard/create" : "/register"}>
                <Button variant="gold" size="lg" className="rounded-2xl shadow-xl">
                  {session ? "Submit Recipe" : "Create Free Account"}
                </Button>
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
