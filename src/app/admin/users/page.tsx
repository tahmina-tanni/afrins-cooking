import React from 'react';
import { getAdminUsersAction } from '@/actions/admin';
import { formatDate } from '@/lib/utils';
import { Search, Users, Shield, UserX, UserCheck } from 'lucide-react';
import { UserAdminActions } from './UserAdminActions';

interface AdminUsersPageProps {
  searchParams: {
    q?: string;
  };
}

export default async function AdminUsersPage({ searchParams }: AdminUsersPageProps) {
  const searchQuery = searchParams.q || '';
  const users = await getAdminUsersAction(searchQuery);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <h1 className="text-xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2.5 font-display">
            <Users className="w-6 h-6 text-emerald-400" />
            Cook Registry Matrix ({users.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">Manage user permissions, review roles, or suspend abusive accounts.</p>
        </div>

        {/* Search */}
        <form action="/admin/users" method="GET" className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            name="q"
            defaultValue={searchQuery}
            placeholder="Search cooks by name or email..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-900 border border-slate-700 text-white text-xs font-semibold focus:outline-none focus:border-emerald-500 placeholder:text-slate-500 shadow-inner"
          />
        </form>
      </div>

      <div className="bg-[#0B0F19] rounded-3xl border border-slate-800/80 shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-900/60">
                <th className="py-4 px-6">Member Profile</th>
                <th className="py-4 px-6">Platform Role</th>
                <th className="py-4 px-6">Account Status</th>
                <th className="py-4 px-6">Kitchen Contributions</th>
                <th className="py-4 px-6">Joined Date</th>
                <th className="py-4 px-6 text-right">Moderation Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-800/30 transition">
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3.5">
                      {u.image ? (
                        <img src={u.image} alt={u.name} className="w-10 h-10 rounded-2xl object-cover ring-1 ring-slate-700 shrink-0" />
                      ) : (
                        <div className="w-10 h-10 rounded-2xl bg-slate-800 text-emerald-400 font-black flex items-center justify-center text-xs shrink-0 shadow-inner">
                          {u.name.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <p className="font-bold text-white text-xs">{u.name}</p>
                        <p className="text-[10px] text-slate-400">{u.email}</p>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider ${
                      u.role === 'ADMIN' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' : 'bg-slate-800 text-slate-300'
                    }`}>
                      {u.role}
                    </span>
                  </td>

                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider ${
                      u.status === 'ACTIVE' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    }`}>
                      {u.status}
                    </span>
                  </td>

                  <td className="py-4 px-6 text-slate-300 font-medium">
                    <span className="font-bold text-white">{u._count?.recipes || 0}</span> dishes • <span className="font-bold text-white">{u._count?.comments || 0}</span> reviews
                  </td>

                  <td className="py-4 px-6 text-slate-400">{formatDate(u.createdAt)}</td>

                  <td className="py-4 px-6 text-right">
                    <UserAdminActions user={u} />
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
