'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { UserSession, CommentWithUser } from '@/types';
import { addCommentAction, deleteCommentAction } from '@/actions/interactions';
import { formatTimeAgo } from '@/lib/utils';
import { Button } from '../ui/Button';
import { TextArea } from '../ui/Input';
import { MessageSquare, Trash2, Send, Sparkles, UserCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface CommentSectionProps {
  recipeId: string;
  comments: CommentWithUser[];
  user?: UserSession | null;
}

export const CommentSection: React.FC<CommentSectionProps> = ({
  recipeId,
  comments: initialComments,
  user,
}) => {
  const router = useRouter();
  const [commentsList, setCommentsList] = useState<CommentWithUser[]>(initialComments);
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      router.push(`/login?callbackUrl=/recipes/${recipeId}`);
      return;
    }

    if (!content.trim()) {
      setError('Please write a review note before posting');
      return;
    }

    setError('');
    setIsSubmitting(true);

    const res = await addCommentAction(recipeId, content);
    setIsSubmitting(false);

    if (res.success && res.comment) {
      const newComment: CommentWithUser = {
        id: res.comment.id,
        content: res.comment.content,
        userId: res.comment.userId,
        recipeId: res.comment.recipeId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        user: {
          id: user.id,
          name: user.name,
          image: user.image,
        },
      };
      setCommentsList([newComment, ...commentsList]);
      setContent('');
      router.refresh();
    } else if (res.error) {
      setError(res.error);
    }
  };

  const handleDelete = async (commentId: string) => {
    if (!confirm('Are you sure you want to remove this kitchen note?')) return;

    const res = await deleteCommentAction(commentId);
    if (res.success) {
      setCommentsList(commentsList.filter((c) => c.id !== commentId));
      router.refresh();
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-5">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-100">
            <MessageSquare className="w-5 h-5 text-emerald-700" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black text-slate-900 font-display">
              Kitchen Notes &amp; Cook Reviews
            </h3>
            <p className="text-xs text-slate-500 font-medium">{commentsList.length} verified community notes</p>
          </div>
        </div>
      </div>

      {/* Write Comment Form */}
      {user ? (
        <form onSubmit={handleSubmit} className="space-y-4 bg-slate-50/70 p-5 rounded-2xl border border-slate-200/60">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <UserCheck className="w-4 h-4 text-emerald-600" />
            <span>Posting as <strong className="text-emerald-950">{user.name}</strong></span>
          </div>
          <TextArea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your culinary tips, substitutions, or cooking experience with this dish..."
            rows={3}
            error={error}
          />
          <div className="flex justify-end">
            <Button
              type="submit"
              variant="primary"
              size="sm"
              isLoading={isSubmitting}
              icon={<Send className="w-3.5 h-3.5" />}
            >
              Publish Note
            </Button>
          </div>
        </form>
      ) : (
        <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-950 to-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm font-bold text-white flex items-center justify-center sm:justify-start gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Cooked this dish at home?
            </h4>
            <p className="text-xs text-slate-300">
              Sign in to leave your feedback and share kitchen tweaks with other home chefs.
            </p>
          </div>
          <Link href={`/login?callbackUrl=/recipes/${recipeId}`} className="shrink-0">
            <Button variant="gold" size="sm">
              Sign In to Review
            </Button>
          </Link>
        </div>
      )}

      {/* Comment List */}
      <div className="space-y-4 pt-2">
        {commentsList.length === 0 ? (
          <div className="text-center py-10 text-slate-400 space-y-2 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
            <MessageSquare className="w-8 h-8 mx-auto text-slate-300" />
            <p className="text-xs font-semibold text-slate-600">No notes written yet.</p>
            <p className="text-[11px] text-slate-400">Be the first to share your experience with this recipe!</p>
          </div>
        ) : (
          commentsList.map((c) => {
            const canDelete = user && (user.id === c.userId || user.role === 'ADMIN');

            return (
              <div
                key={c.id}
                className="flex space-x-3.5 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:border-emerald-200 transition"
              >
                {c.user?.image ? (
                  <img
                    src={c.user.image}
                    alt={c.user.name}
                    className="w-9 h-9 rounded-full object-cover shrink-0 ring-2 ring-emerald-500/20"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-900 to-emerald-950 text-amber-300 font-bold flex items-center justify-center text-xs shrink-0 shadow-inner">
                    {c.user?.name?.charAt(0) || 'U'}
                  </div>
                )}

                <div className="flex-grow space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-slate-900">{c.user?.name}</span>
                      <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded">
                        Verified Cook
                      </span>
                      <span className="text-[10px] text-slate-400">
                        • {formatTimeAgo(c.createdAt)}
                      </span>
                    </div>
                    {canDelete && (
                      <button
                        type="button"
                        onClick={() => handleDelete(c.id)}
                        className="text-slate-400 hover:text-rose-600 transition p-1.5 rounded-lg hover:bg-rose-50 cursor-pointer"
                        title="Delete Note"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line font-normal">
                    {c.content}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
