'use server';

import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { CommentWithUser } from '@/types';

export async function toggleFavoriteAction(recipeId: string) {
  const session = await getSession();
  if (!session) {
    return { error: 'Authentication required', redirectToLogin: true };
  }

  try {
    const existing = await prisma.favorite.findUnique({
      where: {
        userId_recipeId: {
          userId: session.id,
          recipeId,
        },
      },
    });

    if (existing) {
      await prisma.favorite.delete({
        where: { id: existing.id },
      });
      revalidatePath(`/recipes/${recipeId}`);
      revalidatePath('/recipes');
      revalidatePath('/dashboard/saved');
      return { success: true, isFavorited: false };
    } else {
      await prisma.favorite.create({
        data: {
          userId: session.id,
          recipeId,
        },
      });
      revalidatePath(`/recipes/${recipeId}`);
      revalidatePath('/recipes');
      revalidatePath('/dashboard/saved');
      return { success: true, isFavorited: true };
    }
  } catch (err: any) {
    return { error: 'Failed to update favorite status' };
  }
}

export async function rateRecipeAction(recipeId: string, ratingValue: number) {
  const session = await getSession();
  if (!session) {
    return { error: 'Authentication required', redirectToLogin: true };
  }

  if (ratingValue < 1 || ratingValue > 5) {
    return { error: 'Rating must be between 1 and 5 stars' };
  }

  try {
    await prisma.rating.upsert({
      where: {
        userId_recipeId: {
          userId: session.id,
          recipeId,
        },
      },
      update: {
        value: ratingValue,
      },
      create: {
        userId: session.id,
        recipeId,
        value: ratingValue,
      },
    });

    revalidatePath(`/recipes/${recipeId}`);
    revalidatePath('/recipes');
    return { success: true, value: ratingValue };
  } catch (err: any) {
    return { error: 'Failed to submit rating' };
  }
}

export async function addCommentAction(recipeId: string, content: string) {
  const session = await getSession();
  if (!session) {
    return { error: 'Authentication required', redirectToLogin: true };
  }

  if (!content || !content.trim()) {
    return { error: 'Comment content cannot be empty' };
  }

  try {
    const comment = await prisma.comment.create({
      data: {
        content: content.trim(),
        userId: session.id,
        recipeId,
      },
      include: {
        user: { select: { id: true, name: true, image: true } },
      },
    });

    revalidatePath(`/recipes/${recipeId}`);
    return { success: true, comment };
  } catch (err: any) {
    return { error: 'Failed to add comment' };
  }
}

export async function deleteCommentAction(commentId: string) {
  const session = await getSession();
  if (!session) {
    return { error: 'Authentication required' };
  }

  try {
    const comment = await prisma.comment.findUnique({
      where: { id: commentId },
    });

    if (!comment) return { error: 'Comment not found' };

    if (comment.userId !== session.id && session.role !== 'ADMIN') {
      return { error: 'Unauthorized to delete this comment' };
    }

    await prisma.comment.delete({
      where: { id: commentId },
    });

    revalidatePath(`/recipes/${comment.recipeId}`);
    revalidatePath('/admin/comments');
    return { success: true };
  } catch (err: any) {
    return { error: 'Failed to delete comment' };
  }
}

export async function getRecipeCommentsAction(recipeId: string): Promise<CommentWithUser[]> {
  try {
    const comments = await prisma.comment.findMany({
      where: { recipeId },
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { id: true, name: true, image: true } },
      },
    });

    return comments.map((c) => ({
      id: c.id,
      content: c.content,
      userId: c.userId,
      recipeId: c.recipeId,
      createdAt: c.createdAt.toISOString(),
      updatedAt: c.updatedAt.toISOString(),
      user: c.user,
    }));
  } catch (e) {
    return [];
  }
}
