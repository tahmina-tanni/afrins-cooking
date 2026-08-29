import React from 'react';
import Link from 'next/link';
import { getAdminCommentsAction } from '@/actions/admin';
import { formatDate } from '@/lib/utils';
import { Search, MessageSquare, Trash2, ArrowUpRight } from 'lucide-react';
import { CommentAdminActions } from './CommentAdminActions';

interface AdminCommentsPageProps {
  searchParams: {
    q?: string;
  };
}

export default async function AdminCommentsPage({ searchParams }: AdminCommentsPageProps) {
  const searchQuery = searchParams.q || '';
  const comments = await getAdminCommentsAction(searchQuery);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <h1 className="text-xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2.5 font-display">
            <MessageSquare className="w-6 h-6 text-blue-400" />
            Kitchen Notes &amp; Reviews Moderation ({comments.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">Review, verify, or remove user-submitted review notes across recipes.</p>
        </div>

        {/* Search */}
        <form action="/admin/comments" method="GET" className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            name="q"
            defaultValue={searchQuery}
            placeholder="Search notes or authors..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-900 border border-slate-700 text-white text-xs font-semibold focus:outline-none focus:border-emerald-500 placeholder:text-slate-500 shadow-inner"
          />
        </form>
      </div>

      <div className="bg-[#0B0F19] rounded-3xl border border-slate-800/80 shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-900/60">
                <th className="py-4 px-6">Note Content</th>
                <th className="py-4 px-6">Author Profile</th>
                <th className="py-4 px-6">Recipe Target</th>
                <th className="py-4 px-6">Posted Date</th>
                <th className="py-4 px-6 text-right">Moderation Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {comments.map((c) => (
                <tr key={c.id} className="hover:bg-slate-800/30 transition">
                  <td className="py-4 px-6 max-w-xs">
                    <p className="text-slate-200 line-clamp-2 leading-relaxed text-xs">{c.content}</p>
                  </td>

                  <td className="py-4 px-6 text-xs font-bold text-white">
                    {c.user?.name}
                    <p className="text-[10px] text-slate-500 font-normal">{c.user?.email}</p>
                  </td>

                  <td className="py-4 px-6 text-xs text-emerald-400 font-bold">
                    <Link href={`/recipes/${c.recipe?.id}`} className="hover:underline flex items-center gap-1">
                      <span className="truncate max-w-[150px]">{c.recipe?.title}</span>
                      <ArrowUpRight className="w-3 h-3 shrink-0" />
                    </Link>
                  </td>

                  <td className="py-4 px-6 text-slate-400">{formatDate(c.createdAt)}</td>

                  <td className="py-4 px-6 text-right">
                    <CommentAdminActions commentId={c.id} />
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
