import React from 'react';
import Link from 'next/link';
import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { parseJsonArray, formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { deleteRecipeAction } from '@/actions/recipes';
import { PlusCircle, Edit3, Trash2, Eye, ChefHat, Sparkles, UtensilsCrossed, Clock } from 'lucide-react';
import { RecipeDeleteButton } from './RecipeDeleteButton';

export default async function MyRecipesPage() {
  const session = await getSession();
  if (!session) return null;

  const recipes = await prisma.recipe.findMany({
    where: { authorId: session.id },
    orderBy: { createdAt: 'desc' },
    include: {
      _count: { select: { comments: true, favorites: true, ratings: true } }
    }
  });

  return (
    <div className="bg-white/95 backdrop-blur-xl p-6 sm:p-8 rounded-3xl sm:rounded-4xl border border-slate-200/80 shadow-glass space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-800 uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Recipe Studio Portfolio</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display">
            My Recipes ({recipes.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">Manage, edit, or publish your culinary creations.</p>
        </div>

        <Link href="/dashboard/create">
          <Button variant="primary" size="sm" icon={<PlusCircle className="w-4 h-4 text-amber-300" />} className="rounded-full font-bold">
            Publish New Recipe
          </Button>
        </Link>
      </div>

      {recipes.length === 0 ? (
        <div className="text-center py-16 space-y-4 bg-emerald-50/20 rounded-3xl border border-dashed border-emerald-100">
          <div className="w-16 h-16 rounded-3xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto shadow-inner">
            <UtensilsCrossed className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-black text-slate-900 font-display">No Recipes in Your Portfolio Yet</h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
            Ready to share your culinary creations with the community? Click below to publish your first recipe.
          </p>
          <Link href="/dashboard/create">
            <Button variant="primary" className="rounded-full font-bold">Publish Recipe</Button>
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 text-xs font-black text-slate-400 uppercase tracking-wider">
                <th className="py-3.5 px-4">Recipe Dish</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Created Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recipes.map((r) => (
                <tr key={r.id} className="hover:bg-emerald-50/30 transition">
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3.5">
                      <img src={r.image} alt={r.title} className="w-12 h-12 rounded-2xl object-cover shrink-0 ring-1 ring-slate-200" />
                      <div>
                        <Link href={`/recipes/${r.id}`} className="font-black text-slate-900 hover:text-emerald-800 transition font-display">
                          {r.title}
                        </Link>
                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3 text-amber-500" />
                          <span>{r.cookingTime} mins • {r.cuisine}</span>
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-4 font-bold text-slate-700">{r.category}</td>

                  <td className="py-4 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                      r.status === 'PUBLISHED' ? 'bg-emerald-100 text-emerald-900 border border-emerald-200' :
                      r.status === 'DRAFT' ? 'bg-amber-100 text-amber-900 border border-amber-200' : 'bg-rose-100 text-rose-900 border border-rose-200'
                    }`}>
                      {r.status}
                    </span>
                  </td>

                  <td className="py-4 px-4 text-xs text-slate-400 font-medium">{formatDate(r.createdAt)}</td>

                  <td className="py-4 px-4 text-right space-x-2">
                    <Link href={`/recipes/${r.id}`}>
                      <button className="p-2 text-slate-400 hover:text-slate-900 transition rounded-xl hover:bg-slate-100" title="View Recipe">
                        <Eye className="w-4 h-4" />
                      </button>
                    </Link>

                    <Link href={`/dashboard/recipes/${r.id}/edit`}>
                      <button className="p-2 text-slate-400 hover:text-emerald-800 transition rounded-xl hover:bg-emerald-50" title="Edit Recipe">
                        <Edit3 className="w-4 h-4" />
                      </button>
                    </Link>

                    <RecipeDeleteButton recipeId={r.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
