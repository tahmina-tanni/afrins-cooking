'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { deleteRecipeAction } from '@/actions/recipes';
import { Trash2 } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';

export const RecipeDeleteButton: React.FC<{ recipeId: string }> = ({ recipeId }) => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    const res = await deleteRecipeAction(recipeId);
    setIsDeleting(false);

    if (res.success) {
      setIsOpen(false);
      router.refresh();
    } else {
      alert(res.error || 'Failed to delete recipe');
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="p-2 text-slate-400 hover:text-rose-600 transition rounded-lg hover:bg-rose-50"
        title="Delete Recipe"
      >
        <Trash2 className="w-4 h-4" />
      </button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Delete Recipe"
        description="Are you sure you want to delete this recipe? This action cannot be undone."
        onConfirm={handleDelete}
        confirmText="Delete Recipe"
        confirmVariant="danger"
        isLoading={isDeleting}
      />
    </>
  );
};
