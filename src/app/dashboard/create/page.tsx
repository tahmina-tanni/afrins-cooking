import React from 'react';
import { getSession } from '@/lib/auth';
import { RecipeForm } from '@/components/recipes/RecipeForm';

export default async function CreateRecipePage() {
  const session = await getSession();
  if (!session) return null;

  return (
    <div>
      <RecipeForm />
    </div>
  );
}
