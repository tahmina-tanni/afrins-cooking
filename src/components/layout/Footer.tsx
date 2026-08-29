import React from 'react';
import Link from 'next/link';
import { ChefHat, ShieldCheck, Heart, Sparkles, UtensilsCrossed, ArrowRight, Compass } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-12 border-t border-slate-800/80 relative overflow-hidden">
      {/* Background Subtle Mesh Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Brand & Mission Column */}
          <div className="lg:col-span-5 space-y-5">
            <Link href="/" className="flex items-center space-x-3 group inline-flex">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-800 text-white flex items-center justify-center shadow-lg shadow-emerald-900/40">
                <UtensilsCrossed className="w-5 h-5 text-amber-300" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black text-white tracking-tight font-display">
                  Afrin&apos;s Cooking
                </span>
                <span className="text-[10px] font-black tracking-widest text-emerald-400 uppercase">
                  Culinary Studio &amp; Recipes
                </span>
              </div>
            </Link>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              A private culinary atelier curated by <strong className="text-white">Tahmina Tanni</strong>. Dedicated to authentic heritage flavors, foolproof kitchen ratios, and celebrating the art of home gastronomy.
            </p>

            {/* Newsletter Mini Card */}
            <div className="pt-2">
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 max-w-md">
                <p className="text-xs font-bold text-slate-200 mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Receive weekly secret recipes &amp; chef notes</span>
                </p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email..."
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                  <button className="px-4 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition shrink-0">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[11px] font-black text-slate-200 uppercase tracking-widest text-emerald-400">
              Kitchen Catalog
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li><Link href="/" className="hover:text-white transition">Featured Studio</Link></li>
              <li><Link href="/recipes" className="hover:text-white transition">Full Cookbook</Link></li>
              <li><Link href="/categories" className="hover:text-white transition">Collections</Link></li>
              <li><Link href="/recipes?sortBy=rating" className="hover:text-white transition">Top Rated Dishes</Link></li>
              <li><Link href="/recipes?sortBy=quickest" className="hover:text-white transition">15-Min Quick Meals</Link></li>
            </ul>
          </div>

          {/* Popular Collections */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[11px] font-black text-slate-200 uppercase tracking-widest text-amber-400">
              Dishes &amp; Cuisines
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li><Link href="/recipes?category=Breakfast" className="hover:text-white transition">Artisan Breakfast</Link></li>
              <li><Link href="/recipes?category=Lunch" className="hover:text-white transition">Fresh Lunch Bowls</Link></li>
              <li><Link href="/recipes?category=Dinner" className="hover:text-white transition">Signature Dinners</Link></li>
              <li><Link href="/recipes?category=Dessert" className="hover:text-white transition">Gourmet Desserts</Link></li>
            </ul>
          </div>

          {/* Studio Account */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[11px] font-black text-slate-200 uppercase tracking-widest text-slate-400">
              Studio Access
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li><Link href="/login" className="hover:text-white transition">Member Portal</Link></li>
              <li><Link href="/register" className="hover:text-white transition">Join as Community Cook</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition">Creator Dashboard</Link></li>
              <li><Link href="/dashboard/create" className="hover:text-white transition">Submit New Recipe</Link></li>
              <li>
                <Link href="/admin" className="hover:text-emerald-400 transition inline-flex items-center gap-1.5 text-slate-400 font-bold mt-2 pt-2 border-t border-slate-900 w-full">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Admin Control Console</span>
                </Link>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Afrin&apos;s Cooking by Tahmina Tanni. All culinary rights reserved.</p>
          <div className="flex items-center space-x-1">
            <span>Crafted with passion &amp; tested with</span>
            <Heart className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500 inline mx-0.5" />
            <span>by</span>
            <span className="text-slate-200 font-bold ml-1">Tahmina Tanni</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
