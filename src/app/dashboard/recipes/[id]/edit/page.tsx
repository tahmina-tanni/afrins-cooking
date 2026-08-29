import React from 'react';
import { notFound, redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { getRecipeByIdAction } from '@/actions/recipes';
import { RecipeForm } from '@/components/recipes/RecipeForm';

interface EditRecipePageProps {
  params: {
    id: string;
  };
}

export default async function EditRecipePage({ params }: EditRecipePageProps) {
  const session = await getSession();
  if (!session) redirect('/login');

  const recipe = await getRecipeByIdAction(params.id);

  if (!recipe) {
    notFound();
  }

  if (recipe.authorId !== session.id && session.role !== 'ADMIN') {
    redirect('/dashboard/recipes');
  }

  return (
    <div>
      <RecipeForm initialData={recipe} isEdit={true} />
    </div>
  );
}
