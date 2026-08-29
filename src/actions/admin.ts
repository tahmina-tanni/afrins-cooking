'use server';

import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { RecipeStatus, UserStatus } from '@/types';

async function checkAdminAuth() {
  const session = await getSession();
  if (!session || session.role !== 'ADMIN') {
    throw new Error('Access Denied: Admin authorization required');
  }
  return session;
}

export async function getAdminStatsAction() {
  await checkAdminAuth();

  const [totalUsers, totalRecipes, totalComments, totalFavorites, recentUsers, recentRecipes] = await Promise.all([
    prisma.user.count(),
    prisma.recipe.count(),
    prisma.comment.count(),
    prisma.favorite.count(),
    prisma.user.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: { id: true, name: true, email: true, role: true, status: true, createdAt: true }
    }),
    prisma.recipe.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: { id: true, title: true, category: true, status: true, createdAt: true, author: { select: { name: true } } }
    })
  ]);

  return {
    totalUsers,
    totalRecipes,
    totalComments,
    totalFavorites,
    recentUsers: recentUsers.map(u => ({ ...u, createdAt: u.createdAt.toISOString() })),
    recentRecipes: recentRecipes.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })),
  };
}

export async function getAdminUsersAction(searchQuery?: string) {
  await checkAdminAuth();

  const where: any = {};
  if (searchQuery && searchQuery.trim()) {
    const q = searchQuery.trim();
    where.OR = [
      { name: { contains: q, mode: 'insensitive' } },
      { email: { contains: q, mode: 'insensitive' } },
    ];
  }

  const users = await prisma.user.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      role: true,
      status: true,
      createdAt: true,
      _count: {
        select: {
          recipes: true,
          comments: true,
          favorites: true,
        }
      }
    }
  });

  return users.map(u => ({
    ...u,
    createdAt: u.createdAt.toISOString()
  }));
}

export async function toggleUserStatusAction(userId: string, newStatus: UserStatus) {
  await checkAdminAuth();

  try {
    const user = await prisma.user.update({
      where: { id: userId },
      data: { status: newStatus },
    });

    revalidatePath('/admin/users');
    return { success: true, status: user.status };
  } catch (e) {
    return { error: 'Failed to update user status' };
  }
}

export async function deleteUserAction(userId: string) {
  const session = await checkAdminAuth();

  if (userId === session.id) {
    return { error: 'Cannot delete your own admin account' };
  }

  try {
    await prisma.user.delete({
      where: { id: userId },
    });

    revalidatePath('/admin/users');
    revalidatePath('/admin');
    return { success: true };
  } catch (e) {
    return { error: 'Failed to delete user' };
  }
}

export async function getAdminRecipesAction(searchQuery?: string, statusFilter?: string) {
  await checkAdminAuth();

  const where: any = {};
  if (searchQuery && searchQuery.trim()) {
    const q = searchQuery.trim();
    where.OR = [
      { title: { contains: q, mode: 'insensitive' } },
      { category: { contains: q, mode: 'insensitive' } },
      { cuisine: { contains: q, mode: 'insensitive' } },
    ];
  }

  if (statusFilter && statusFilter !== 'ALL') {
    where.status = statusFilter as RecipeStatus;
  }

  const recipes = await prisma.recipe.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    include: {
      author: { select: { id: true, name: true, email: true } },
      _count: { select: { comments: true, favorites: true, ratings: true } }
    }
  });

  return recipes.map(r => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
  }));
}

export async function moderateRecipeStatusAction(recipeId: string, newStatus: RecipeStatus) {
  await checkAdminAuth();

  try {
    await prisma.recipe.update({
      where: { id: recipeId },
      data: { status: newStatus },
    });

    revalidatePath('/admin/recipes');
    revalidatePath('/recipes');
    revalidatePath('/');
    return { success: true };
  } catch (e) {
    return { error: 'Failed to update recipe status' };
  }
}

export async function deleteRecipeAdminAction(recipeId: string) {
  await checkAdminAuth();

  try {
    await prisma.recipe.delete({
      where: { id: recipeId },
    });

    revalidatePath('/admin/recipes');
    revalidatePath('/recipes');
    revalidatePath('/');
    return { success: true };
  } catch (e) {
    return { error: 'Failed to delete recipe' };
  }
}

export async function getAdminCommentsAction(searchQuery?: string) {
  await checkAdminAuth();

  const where: any = {};
  if (searchQuery && searchQuery.trim()) {
    const q = searchQuery.trim();
    where.OR = [
      { content: { contains: q, mode: 'insensitive' } },
      { user: { name: { contains: q, mode: 'insensitive' } } },
      { recipe: { title: { contains: q, mode: 'insensitive' } } },
    ];
  }

  const comments = await prisma.comment.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    include: {
      user: { select: { id: true, name: true, email: true } },
      recipe: { select: { id: true, title: true } }
    }
  });

  return comments.map(c => ({
    ...c,
    createdAt: c.createdAt.toISOString()
  }));
}

export async function deleteCommentAdminAction(commentId: string) {
  await checkAdminAuth();

  try {
    const comment = await prisma.comment.delete({
      where: { id: commentId },
    });

    revalidatePath('/admin/comments');
    revalidatePath(`/recipes/${comment.recipeId}`);
    return { success: true };
  } catch (e) {
    return { error: 'Failed to delete comment' };
  }
}
