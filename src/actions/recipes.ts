'use server';

import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { Difficulty, RecipeStatus, RecipeFilters, RecipeWithAuthorAndStats } from '@/types';
import { parseJsonArray } from '@/lib/utils';

export async function createRecipeAction(formData: FormData) {
  const session = await getSession();
  if (!session) return { error: 'Authentication required' };

  if (session.status === 'SUSPENDED') {
    return { error: 'Your account is suspended' };
  }

  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const image = formData.get('image') as string;
  const cookingTimeStr = formData.get('cookingTime') as string;
  const difficulty = (formData.get('difficulty') as Difficulty) || 'EASY';
  const cuisine = formData.get('cuisine') as string;
  const category = formData.get('category') as string;
  const ingredientsStr = formData.get('ingredients') as string;
  const instructionsStr = formData.get('instructions') as string;
  const status = (formData.get('status') as RecipeStatus) || 'PUBLISHED';

  if (!title || !description || !image || !cookingTimeStr || !cuisine || !category) {
    return { error: 'Please fill in all required fields' };
  }

  const cookingTime = parseInt(cookingTimeStr, 10);
  if (isNaN(cookingTime) || cookingTime <= 0) {
    return { error: 'Invalid cooking time' };
  }

  const ingredientsList = parseJsonArray(ingredientsStr);
  const instructionsList = parseJsonArray(instructionsStr);

  if (ingredientsList.length === 0) {
    return { error: 'Please add at least one ingredient' };
  }

  if (instructionsList.length === 0) {
    return { error: 'Please add at least one cooking step' };
  }

  try {
    const recipe = await prisma.recipe.create({
      data: {
        title: title.trim(),
        description: description.trim(),
        image: image.trim(),
        cookingTime,
        difficulty,
        cuisine: cuisine.trim(),
        category: category.trim(),
        ingredients: JSON.stringify(ingredientsList),
        instructions: JSON.stringify(instructionsList),
        status,
        authorId: session.id,
      },
    });

    revalidatePath('/');
    revalidatePath('/recipes');
    revalidatePath('/dashboard');
    revalidatePath('/dashboard/recipes');

    return { success: true, recipeId: recipe.id };
  } catch (err: any) {
    console.error('Error creating recipe:', err);
    return { error: 'Failed to create recipe. Please try again.' };
  }
}

export async function updateRecipeAction(recipeId: string, formData: FormData) {
  const session = await getSession();
  if (!session) return { error: 'Authentication required' };

  const existing = await prisma.recipe.findUnique({
    where: { id: recipeId },
  });

  if (!existing) return { error: 'Recipe not found' };

  if (existing.authorId !== session.id && session.role !== 'ADMIN') {
    return { error: 'Unauthorized: You can only edit your own recipes' };
  }

  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const image = formData.get('image') as string;
  const cookingTimeStr = formData.get('cookingTime') as string;
  const difficulty = (formData.get('difficulty') as Difficulty) || 'EASY';
  const cuisine = formData.get('cuisine') as string;
  const category = formData.get('category') as string;
  const ingredientsStr = formData.get('ingredients') as string;
  const instructionsStr = formData.get('instructions') as string;
  const status = (formData.get('status') as RecipeStatus) || existing.status;

  if (!title || !description || !image || !cookingTimeStr || !cuisine || !category) {
    return { error: 'Please fill in all required fields' };
  }

  const cookingTime = parseInt(cookingTimeStr, 10);
  const ingredientsList = parseJsonArray(ingredientsStr);
  const instructionsList = parseJsonArray(instructionsStr);

  try {
    await prisma.recipe.update({
      where: { id: recipeId },
      data: {
        title: title.trim(),
        description: description.trim(),
        image: image.trim(),
        cookingTime,
        difficulty,
        cuisine: cuisine.trim(),
        category: category.trim(),
        ingredients: JSON.stringify(ingredientsList),
        instructions: JSON.stringify(instructionsList),
        status,
      },
    });

    revalidatePath('/');
    revalidatePath('/recipes');
    revalidatePath(`/recipes/${recipeId}`);
    revalidatePath('/dashboard/recipes');

    return { success: true };
  } catch (e) {
    return { error: 'Failed to update recipe' };
  }
}

export async function deleteRecipeAction(recipeId: string) {
  const session = await getSession();
  if (!session) return { error: 'Authentication required' };

  const existing = await prisma.recipe.findUnique({
    where: { id: recipeId },
  });

  if (!existing) return { error: 'Recipe not found' };

  if (existing.authorId !== session.id && session.role !== 'ADMIN') {
    return { error: 'Unauthorized: You can only delete your own recipes' };
  }

  try {
    await prisma.recipe.delete({
      where: { id: recipeId },
    });

    revalidatePath('/');
    revalidatePath('/recipes');
    revalidatePath('/dashboard/recipes');
    revalidatePath('/admin/recipes');

    return { success: true };
  } catch (e) {
    return { error: 'Failed to delete recipe' };
  }
}

export async function getRecipesAction(filters: RecipeFilters = {}): Promise<{
  recipes: RecipeWithAuthorAndStats[];
  total: number;
  categories: string[];
  cuisines: string[];
}> {
  const session = await getSession();

  const where: any = {
    status: 'PUBLISHED',
  };

  if (filters.search && filters.search.trim()) {
    const q = filters.search.trim();
    where.OR = [
      { title: { contains: q, mode: 'insensitive' } },
      { description: { contains: q, mode: 'insensitive' } },
      { cuisine: { contains: q, mode: 'insensitive' } },
      { category: { contains: q, mode: 'insensitive' } },
    ];
  }

  if (filters.category && filters.category !== 'All') {
    where.category = { equals: filters.category, mode: 'insensitive' };
  }

  if (filters.cuisine && filters.cuisine !== 'All') {
    where.cuisine = { equals: filters.cuisine, mode: 'insensitive' };
  }

  if (filters.difficulty && filters.difficulty !== 'All') {
    where.difficulty = filters.difficulty as Difficulty;
  }

  if (filters.maxCookingTime && filters.maxCookingTime > 0) {
    where.cookingTime = { lte: filters.maxCookingTime };
  }

  let orderBy: any = { createdAt: 'desc' };
  if (filters.sortBy === 'quickest') {
    orderBy = { cookingTime: 'asc' };
  }

  try {
    const [recipesRaw, total, distinctCategories, distinctCuisines] = await Promise.all([
      prisma.recipe.findMany({
        where,
        orderBy,
        include: {
          author: { select: { id: true, name: true, image: true } },
          ratings: true,
          favorites: session ? { where: { userId: session.id } } : false,
          _count: { select: { comments: true, favorites: true, ratings: true } },
        },
      }),
      prisma.recipe.count({ where }),
      prisma.recipe.findMany({
        where: { status: 'PUBLISHED' },
        select: { category: true },
        distinct: ['category'],
      }),
      prisma.recipe.findMany({
        where: { status: 'PUBLISHED' },
        select: { cuisine: true },
        distinct: ['cuisine'],
      }),
    ]);

    const formatted: RecipeWithAuthorAndStats[] = recipesRaw.map((r) => {
      const ratingSum = r.ratings.reduce((acc, curr) => acc + curr.value, 0);
      const avgRating = r.ratings.length > 0 ? parseFloat((ratingSum / r.ratings.length).toFixed(1)) : 0;
      const isFavorited = Array.isArray(r.favorites) && r.favorites.length > 0;
      const userRatingObj = Array.isArray(r.ratings) && session ? r.ratings.find(rt => rt.userId === session.id) : null;

      return {
        id: r.id,
        title: r.title,
        description: r.description,
        image: r.image,
        ingredients: parseJsonArray(r.ingredients),
        instructions: parseJsonArray(r.instructions),
        cookingTime: r.cookingTime,
        difficulty: r.difficulty as Difficulty,
        cuisine: r.cuisine,
        category: r.category,
        status: r.status as RecipeStatus,
        authorId: r.authorId,
        createdAt: r.createdAt.toISOString(),
        updatedAt: r.updatedAt.toISOString(),
        author: r.author,
        _count: r._count,
        avgRating,
        ratingCount: r.ratings.length,
        isFavorited,
        userRating: userRatingObj ? userRatingObj.value : null,
      };
    });

    if (filters.sortBy === 'rating') {
      formatted.sort((a, b) => b.avgRating - a.avgRating);
    }

    return {
      recipes: formatted,
      total,
      categories: distinctCategories.map((c) => c.category),
      cuisines: distinctCuisines.map((c) => c.cuisine),
    };
  } catch (e) {
    console.error('getRecipesAction error:', e);
    return { recipes: [], total: 0, categories: [], cuisines: [] };
  }
}

export async function getRecipeByIdAction(id: string): Promise<RecipeWithAuthorAndStats | null> {
  const session = await getSession();

  try {
    const r = await prisma.recipe.findUnique({
      where: { id },
      include: {
        author: { select: { id: true, name: true, image: true } },
        ratings: true,
        favorites: session ? { where: { userId: session.id } } : false,
        _count: { select: { comments: true, favorites: true, ratings: true } },
      },
    });

    if (!r) return null;

    // Check visibility if draft or hidden
    if (r.status !== 'PUBLISHED') {
      if (!session || (session.id !== r.authorId && session.role !== 'ADMIN')) {
        return null;
      }
    }

    const ratingSum = r.ratings.reduce((acc, curr) => acc + curr.value, 0);
    const avgRating = r.ratings.length > 0 ? parseFloat((ratingSum / r.ratings.length).toFixed(1)) : 0;
    const isFavorited = Array.isArray(r.favorites) && r.favorites.length > 0;
    const userRatingObj = session ? r.ratings.find(rt => rt.userId === session.id) : null;

    return {
      id: r.id,
      title: r.title,
      description: r.description,
      image: r.image,
      ingredients: parseJsonArray(r.ingredients),
      instructions: parseJsonArray(r.instructions),
      cookingTime: r.cookingTime,
      difficulty: r.difficulty as Difficulty,
      cuisine: r.cuisine,
      category: r.category,
      status: r.status as RecipeStatus,
      authorId: r.authorId,
      createdAt: r.createdAt.toISOString(),
      updatedAt: r.updatedAt.toISOString(),
      author: r.author,
      _count: r._count,
      avgRating,
      ratingCount: r.ratings.length,
      isFavorited,
      userRating: userRatingObj ? userRatingObj.value : null,
    };
  } catch (e) {
    console.error('getRecipeByIdAction error:', e);
    return null;
  }
}
