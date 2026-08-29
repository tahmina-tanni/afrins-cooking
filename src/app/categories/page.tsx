import React from 'react';
import Link from 'next/link';
import { getSession } from '@/lib/auth';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ArrowRight, ArrowUpRight, Sparkles, UtensilsCrossed } from 'lucide-react';

export default async function CategoriesPage() {
  const session = await getSession();

  const categories = [
    { 
      title: 'Artisan Breakfast & Brunch', 
      slug: 'Breakfast',
      badge: 'Morning Atelier', 
      desc: 'Fluffy buttermilk brioche pancakes, smashed avocado sourdough toasts, and shakshuka skillets.', 
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=80',
      count: '95+ Dishes'
    },
    { 
      title: 'Heritage Traditional & Royal', 
      slug: 'Dinner',
      badge: 'Slow Cook', 
      desc: 'Authentic royal kacchi biryanis, slow-braised curries, and heritage Mughal delicacies.', 
      image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=80',
      count: '150+ Dishes'
    },
    { 
      title: 'Midday Gourmet Bowls', 
      slug: 'Lunch',
      badge: 'Nutrient Rich', 
      desc: 'Mediterranean grain bowls, vibrant green goddess salads, and quick artisan protein dishes.', 
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80',
      count: '120+ Dishes'
    },
    { 
      title: 'Signature Evening Dinners', 
      slug: 'Dinner',
      badge: 'Chef Masterpiece', 
      desc: 'Rosemary garlic cutlets, fresh handmade pasta, roasted poultry, and centerpiece feasts.', 
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80',
      count: '180+ Dishes'
    },
    { 
      title: 'Confections & Desserts', 
      slug: 'Dessert',
      badge: 'Sweet Art', 
      desc: 'Molten chocolate lava tortes, pistachio baklava, saffron kulfi, and fine fruit tarts.', 
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80',
      count: '80+ Dishes'
    },
    { 
      title: '15-Min Express Meals', 
      slug: 'Quick Meals',
      badge: 'Express Gourmet', 
      desc: 'Chili crisp wok noodles, speedy sheet-pan roasted vegetables, and weeknight time-savers.', 
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=80',
      count: '110+ Dishes'
    },
    { 
      title: 'Wholesome & Botanical', 
      slug: 'Healthy',
      badge: 'Pure Plant', 
      desc: 'Nutrient-rich vegan and vegetarian dishes celebrating farm-fresh produce and wild spices.', 
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80',
      count: '130+ Dishes'
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC]">
      <Navbar user={session} />

      <main className="flex-grow py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Header Banner */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-black border border-emerald-200">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Curated Culinary Collections</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-display tracking-tight">
              Explore by Meal &amp; Mood
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 font-normal leading-relaxed">
              Explore meticulously tested collections curated to match every occasion, flavor craving, and dining time.
            </p>
          </div>

          {/* Categories Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((cat) => (
              <Link
                key={cat.title}
                href={`/recipes?category=${encodeURIComponent(cat.slug)}`}
                className="group relative bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl hover:shadow-emerald-900/10 hover:-translate-y-1 transition duration-300 flex flex-col h-full"
              >
                <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                  
                  <div className="absolute top-4 left-4 z-10">
                    <span className="text-[10px] font-black uppercase tracking-widest bg-emerald-950/80 backdrop-blur-md text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full shadow-sm">
                      {cat.badge}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 z-10">
                    <span className="text-[10px] font-black bg-slate-950/80 backdrop-blur-md text-amber-300 px-3 py-1 rounded-full border border-white/10 shadow-sm">
                      {cat.count}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-5 right-5 z-10 text-white">
                    <h3 className="text-lg sm:text-xl font-black font-display leading-tight">{cat.title}</h3>
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">{cat.desc}</p>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-800 group-hover:text-emerald-950 transition">
                    <span>Browse {cat.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
