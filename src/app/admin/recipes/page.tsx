import React from 'react';
import Link from 'next/link';
import { getAdminRecipesAction } from '@/actions/admin';
import { formatDate } from '@/lib/utils';
import { Search, ChefHat, Eye, EyeOff, Trash2, UtensilsCrossed, Clock } from 'lucide-react';
import { RecipeAdminActions } from './RecipeAdminActions';

interface AdminRecipesPageProps {
  searchParams: {
    q?: string;
    status?: string;
  };
}

export default async function AdminRecipesPage({ searchParams }: AdminRecipesPageProps) {
  const searchQuery = searchParams.q || '';
  const statusFilter = searchParams.status || 'ALL';
  const recipes = await getAdminRecipesAction(searchQuery, statusFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <h1 className="text-xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2.5 font-display">
            <ChefHat className="w-6 h-6 text-amber-400" />
            Recipe Moderation Matrix ({recipes.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">Filter, inspect, hide, or approve recipes across the entire community catalog.</p>
        </div>

        {/* Search & Filter Controls */}
        <form action="/admin/recipes" method="GET" className="flex flex-wrap items-center gap-3">
          <select
            name="status"
            defaultValue={statusFilter}
            className="px-3.5 py-2.5 rounded-2xl bg-slate-900 border border-slate-700 text-white text-xs font-bold focus:outline-none focus:border-emerald-500 shadow-inner"
          >
            <option value="ALL">All Statuses</option>
            <option value="PUBLISHED">PUBLISHED</option>
            <option value="HIDDEN">HIDDEN</option>
            <option value="DRAFT">DRAFT</option>
          </select>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              name="q"
              defaultValue={searchQuery}
              placeholder="Search recipes, chefs..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-900 border border-slate-700 text-white text-xs font-semibold focus:outline-none focus:border-emerald-500 placeholder:text-slate-500 shadow-inner"
            />
          </div>
        </form>
      </div>

      <div className="bg-[#0B0F19] rounded-3xl border border-slate-800/80 shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-900/60">
                <th className="py-4 px-6">Dish</th>
                <th className="py-4 px-6">Cook / Author</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6">Published</th>
                <th className="py-4 px-6 text-right">Moderation Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {recipes.map((r) => (
                <tr key={r.id} className="hover:bg-slate-800/30 transition">
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3.5">
                      <img src={r.image} alt={r.title} className="w-11 h-11 rounded-xl object-cover shrink-0 ring-1 ring-slate-700" />
                      <div className="max-w-[200px]">
                        <Link href={`/recipes/${r.id}`} className="font-bold text-white hover:text-emerald-400 transition truncate block">
                          {r.title}
                        </Link>
                        <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3 text-amber-500" />
                          <span>{r.cookingTime} mins • {r.cuisine}</span>
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-6 text-slate-300 font-medium">
                    <p className="font-bold text-white">{r.author?.name}</p>
                    <p className="text-[10px] text-slate-500">{r.author?.email}</p>
                  </td>

                  <td className="py-4 px-6 font-bold text-slate-300">{r.category}</td>

                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider ${
                      r.status === 'PUBLISHED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      r.status === 'HIDDEN' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      {r.status}
                    </span>
                  </td>

                  <td className="py-4 px-6 text-slate-400">{formatDate(r.createdAt)}</td>

                  <td className="py-4 px-6 text-right">
                    <RecipeAdminActions recipe={r} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
