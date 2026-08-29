import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { getRecipeByIdAction, getRecipesAction } from '@/actions/recipes';
import { getRecipeCommentsAction } from '@/actions/interactions';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { RatingStars } from '@/components/recipes/RatingStars';
import { FavoriteButton } from '@/components/recipes/FavoriteButton';
import { CommentSection } from '@/components/recipes/CommentSection';
import { RecipeCard } from '@/components/recipes/RecipeCard';
import { formatDate } from '@/lib/utils';
import { 
  Clock, 
  ChefHat, 
  UtensilsCrossed, 
  CheckCircle2, 
  Sparkles, 
  Edit3, 
  ArrowLeft,
  Flame,
  Globe,
  Award,
  Share2
} from 'lucide-react';

interface RecipeDetailPageProps {
  params: {
    id: string;
  };
}

export default async function RecipeDetailPage({ params }: RecipeDetailPageProps) {
  const session = await getSession();
  const recipe = await getRecipeByIdAction(params.id);

  if (!recipe) {
    notFound();
  }

  const comments = await getRecipeCommentsAction(params.id);
  const { recipes: relatedCandidate } = await getRecipesAction({ category: recipe.category, limit: 4 });
  const relatedRecipes = relatedCandidate.filter((r) => r.id !== recipe.id).slice(0, 3);

  const isOwner = session && (session.id === recipe.authorId || session.role === 'ADMIN');

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC]">
      <Navbar user={session} />

      <main className="flex-grow py-8 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Top Bar Navigation & Controls */}
          <div className="flex items-center justify-between">
            <Link
              href="/recipes"
              className="inline-flex items-center space-x-2 text-xs font-bold text-slate-600 hover:text-emerald-800 transition bg-white px-3.5 py-2 rounded-full border border-slate-200 shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all dishes</span>
            </Link>

            {isOwner && (
              <Link
                href={`/dashboard/recipes/${recipe.id}/edit`}
                className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-full text-xs font-bold shadow-md shadow-emerald-700/20 transition"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Recipe</span>
              </Link>
            )}
          </div>

          {/* Cinematic Hero Container */}
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl sm:rounded-4xl overflow-hidden border border-slate-200/80 shadow-glass">
            
            {/* Image Header */}
            <div className="relative h-80 sm:h-[450px] w-full bg-slate-900">
              <img
                src={recipe.image}
                alt={recipe.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

              {/* Badges Overlay */}
              <div className="absolute top-5 left-5 z-10 flex flex-wrap items-center gap-2">
                <span className="px-3.5 py-1 text-[11px] font-black uppercase tracking-widest bg-slate-950/80 backdrop-blur-md text-amber-300 rounded-full border border-white/15 shadow-sm">
                  {recipe.category}
                </span>
                <span className="px-3.5 py-1 text-[11px] font-black uppercase tracking-widest bg-emerald-950/80 backdrop-blur-md text-emerald-300 rounded-full border border-emerald-500/30 shadow-sm">
                  {recipe.cuisine}
                </span>
                {recipe.status !== 'PUBLISHED' && (
                  <span className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider bg-rose-600 text-white rounded-full">
                    {recipe.status}
                  </span>
                )}
              </div>

              <div className="absolute top-5 right-5 z-10">
                <FavoriteButton recipeId={recipe.id} initialFavorited={recipe.isFavorited} size="md" />
              </div>

              {/* Title & Author Info in Hero */}
              <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-8 right-6 sm:right-8 z-10 text-white space-y-3">
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight font-display leading-tight text-white">
                  {recipe.title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 font-medium pt-1">
                  <div className="flex items-center space-x-2.5 bg-slate-950/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                    {recipe.author?.image ? (
                      <img
                        src={recipe.author.image}
                        alt={recipe.author.name}
                        className="w-5 h-5 rounded-full object-cover ring-1 ring-emerald-400"
                      />
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-emerald-700 text-amber-300 font-bold flex items-center justify-center text-[9px]">
                        {recipe.author?.name?.charAt(0) || 'C'}
                      </div>
                    )}
                    <span className="font-bold text-slate-100">{recipe.author?.name || 'Tahmina Tanni'}</span>
                  </div>
                  <span>•</span>
                  <span>Curated on {formatDate(recipe.createdAt)}</span>
                </div>
              </div>
            </div>

            {/* Quick Stats Telemetry HUD */}
            <div className="p-6 bg-slate-50/90 border-b border-slate-200/70 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div className="space-y-1 p-3 rounded-2xl bg-white border border-slate-200/60 shadow-sm">
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Cooking Time</p>
                <p className="text-sm font-black text-slate-900 flex items-center justify-center gap-1.5">
                  <Clock className="w-4 h-4 text-amber-500" />
                  <span>{recipe.cookingTime} mins</span>
                </p>
              </div>

              <div className="space-y-1 p-3 rounded-2xl bg-white border border-slate-200/60 shadow-sm">
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Difficulty Level</p>
                <p className="text-sm font-black text-slate-900 uppercase">
                  {recipe.difficulty}
                </p>
              </div>

              <div className="space-y-1 p-3 rounded-2xl bg-white border border-slate-200/60 shadow-sm">
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Community Rating</p>
                <div className="flex items-center justify-center pt-0.5">
                  <RatingStars
                    recipeId={recipe.id}
                    avgRating={recipe.avgRating}
                    ratingCount={recipe.ratingCount}
                    readOnly
                    size="sm"
                  />
                </div>
              </div>

              <div className="space-y-1 p-3 rounded-2xl bg-white border border-slate-200/60 shadow-sm">
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Your Rating</p>
                <div className="flex items-center justify-center pt-0.5">
                  <RatingStars
                    recipeId={recipe.id}
                    initialRating={recipe.userRating}
                    size="sm"
                  />
                </div>
              </div>
            </div>

            {/* Description & Story */}
            <div className="p-6 sm:p-10 space-y-3">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-emerald-800">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Culinary Story &amp; Flavor Profile</span>
              </div>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-normal whitespace-pre-line">
                {recipe.description}
              </p>
            </div>
          </div>

          {/* Main Recipe Content (Ingredients & Cooking Steps) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Ingredients Sidebar (4 Cols) */}
            <div className="lg:col-span-4 bg-white/95 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-glass space-y-6 h-fit sticky top-24">
              <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
                <div className="p-2.5 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-100">
                  <UtensilsCrossed className="w-5 h-5 text-emerald-700" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 font-display">Ingredients</h3>
                  <p className="text-[11px] text-slate-400 font-medium">{recipe.ingredients.length} items required</p>
                </div>
              </div>

              <ul className="space-y-3.5">
                {recipe.ingredients.map((ing, idx) => (
                  <li key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-700 group">
                    <input
                      type="checkbox"
                      id={`ing-${idx}`}
                      className="mt-1 rounded-md text-emerald-600 focus:ring-emerald-500 border-slate-300 w-4 h-4 cursor-pointer"
                    />
                    <label htmlFor={`ing-${idx}`} className="leading-snug cursor-pointer group-hover:text-slate-950 font-medium">
                      {ing}
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            {/* Step-by-Step Walkthrough (8 Cols) */}
            <div className="lg:col-span-8 bg-white/95 backdrop-blur-xl rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-glass space-y-8">
              <div className="flex items-center space-x-3 pb-5 border-b border-slate-100">
                <div className="p-2.5 rounded-2xl bg-amber-50 text-amber-800 border border-amber-100">
                  <ChefHat className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 font-display">Cooking Method &amp; Instructions</h3>
                  <p className="text-[11px] text-slate-400 font-medium">Follow step-by-step for the authentic texture and aroma</p>
                </div>
              </div>

              <ol className="space-y-6">
                {recipe.instructions.map((step, idx) => (
                  <li key={idx} className="flex space-x-4 p-4 rounded-2xl bg-slate-50/70 border border-slate-100 hover:border-emerald-200 transition">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-slate-900 to-emerald-950 text-amber-300 font-black text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-md">
                      {idx + 1}
                    </div>
                    <div className="space-y-1 flex-1">
                      <h4 className="text-xs font-black uppercase tracking-wider text-emerald-800">
                        Step {idx + 1}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal whitespace-pre-line">
                        {step}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

          </div>

          {/* Comments & Reviews Section */}
          <CommentSection recipeId={recipe.id} comments={comments} user={session} />

          {/* Related Recipes */}
          {relatedRecipes.length > 0 && (
            <div className="space-y-6 pt-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <h3 className="text-xl font-black text-slate-900 font-display">
                  More in {recipe.category}
                </h3>
                <Link href={`/recipes?category=${encodeURIComponent(recipe.category)}`} className="text-xs font-bold text-emerald-800 hover:text-emerald-950">
                  Explore category →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {relatedRecipes.map((r) => (
                  <RecipeCard key={r.id} recipe={r} />
                ))}
              </div>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}
