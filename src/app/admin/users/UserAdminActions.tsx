'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toggleUserStatusAction, deleteUserAction } from '@/actions/admin';
import { UserX, UserCheck, Trash2 } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { UserStatus } from '@/types';

interface UserAdminActionsProps {
  user: {
    id: string;
    name: string;
    role: string;
    status: UserStatus;
  };
}

export const UserAdminActions: React.FC<UserAdminActionsProps> = ({ user }) => {
  const router = useRouter();
  const [isDeletingModalOpen, setIsDeletingModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleToggleStatus = async () => {
    setIsSubmitting(true);
    const newStatus: UserStatus = user.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    const res = await toggleUserStatusAction(user.id, newStatus);
    setIsSubmitting(false);

    if (res.success) {
      router.refresh();
    } else {
      alert(res.error || 'Failed to update user status');
    }
  };

  const handleDeleteUser = async () => {
    setIsSubmitting(true);
    const res = await deleteUserAction(user.id);
    setIsSubmitting(false);

    if (res.success) {
      setIsDeletingModalOpen(false);
      router.refresh();
    } else {
      alert(res.error || 'Failed to delete user');
    }
  };

  return (
    <div className="flex items-center justify-end space-x-2">
      <button
        type="button"
        onClick={handleToggleStatus}
        disabled={isSubmitting}
        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm ${
          user.status === 'ACTIVE'
            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 hover:bg-rose-500/30'
            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30'
        }`}
      >
        {user.status === 'ACTIVE' ? (
          <>
            <UserX className="w-3.5 h-3.5" />
            <span>Suspend</span>
          </>
        ) : (
          <>
            <UserCheck className="w-3.5 h-3.5" />
            <span>Activate</span>
          </>
        )}
      </button>

      {user.role !== 'ADMIN' && (
        <button
          type="button"
          onClick={() => setIsDeletingModalOpen(true)}
          disabled={isSubmitting}
          className="p-1.5 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition"
          title="Delete User Account"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}

      <Modal
        isOpen={isDeletingModalOpen}
        onClose={() => setIsDeletingModalOpen(false)}
        title={`Delete User "${user.name}"`}
        description="Are you sure you want to delete this user account? All their uploaded recipes, comments, and favorites will be permanently removed."
        onConfirm={handleDeleteUser}
        confirmText="Delete Account"
        confirmVariant="danger"
        isLoading={isSubmitting}
      />
    </div>
  );
};
