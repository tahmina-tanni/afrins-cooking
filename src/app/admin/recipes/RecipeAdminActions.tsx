'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { moderateRecipeStatusAction, deleteRecipeAdminAction } from '@/actions/admin';
import { Eye, EyeOff, Trash2 } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { RecipeStatus } from '@/types';

interface RecipeAdminActionsProps {
  recipe: {
    id: string;
    title: string;
    status: RecipeStatus;
  };
}

export const RecipeAdminActions: React.FC<RecipeAdminActionsProps> = ({ recipe }) => {
  const router = useRouter();
  const [isDeletingModalOpen, setIsDeletingModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleToggleStatus = async () => {
    setIsSubmitting(true);
    const newStatus: RecipeStatus = recipe.status === 'PUBLISHED' ? 'HIDDEN' : 'PUBLISHED';
    const res = await moderateRecipeStatusAction(recipe.id, newStatus);
    setIsSubmitting(false);

    if (res.success) {
      router.refresh();
    } else {
      alert(res.error || 'Failed to update recipe status');
    }
  };

  const handleDeleteRecipe = async () => {
    setIsSubmitting(true);
    const res = await deleteRecipeAdminAction(recipe.id);
    setIsSubmitting(false);

    if (res.success) {
      setIsDeletingModalOpen(false);
      router.refresh();
    } else {
      alert(res.error || 'Failed to delete recipe');
    }
  };

  return (
    <div className="flex items-center justify-end space-x-2">
      <button
        type="button"
        onClick={handleToggleStatus}
        disabled={isSubmitting}
        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm ${
          recipe.status === 'PUBLISHED'
            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 hover:bg-rose-500/30'
            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30'
        }`}
      >
        {recipe.status === 'PUBLISHED' ? (
          <>
            <EyeOff className="w-3.5 h-3.5" />
            <span>Hide</span>
          </>
        ) : (
          <>
            <Eye className="w-3.5 h-3.5" />
            <span>Publish</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={() => setIsDeletingModalOpen(true)}
        disabled={isSubmitting}
        className="p-1.5 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition"
        title="Delete Recipe"
      >
        <Trash2 className="w-4 h-4" />
      </button>

      <Modal
        isOpen={isDeletingModalOpen}
        onClose={() => setIsDeletingModalOpen(false)}
        title={`Delete Recipe "${recipe.title}"`}
        description="Are you sure you want to delete this recipe? It will be permanently deleted from the platform."
        onConfirm={handleDeleteRecipe}
        confirmText="Delete Recipe"
        confirmVariant="danger"
        isLoading={isSubmitting}
      />
    </div>
  );
};
