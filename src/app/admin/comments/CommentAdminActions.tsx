'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { deleteCommentAdminAction } from '@/actions/admin';
import { Trash2 } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';

export const CommentAdminActions: React.FC<{ commentId: string }> = ({ commentId }) => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    const res = await deleteCommentAdminAction(commentId);
    setIsDeleting(false);

    if (res.success) {
      setIsOpen(false);
      router.refresh();
    } else {
      alert(res.error || 'Failed to delete comment');
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="p-1.5 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition"
        title="Delete Comment Note"
      >
        <Trash2 className="w-4 h-4" />
      </button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Delete Review Note"
        description="Are you sure you want to delete this kitchen note? This action cannot be undone."
        onConfirm={handleDelete}
        confirmText="Delete Note"
        confirmVariant="danger"
        isLoading={isDeleting}
      />
    </>
  );
};
