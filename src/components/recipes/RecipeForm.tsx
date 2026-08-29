'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '../ui/Button';
import { Input, TextArea } from '../ui/Input';
import { Difficulty, RecipeStatus, RecipeWithAuthorAndStats } from '@/types';
import { createRecipeAction, updateRecipeAction } from '@/actions/recipes';
import { 
  Plus, 
  Trash2, 
  Image as ImageIcon, 
  Clock, 
  ChefHat, 
  UtensilsCrossed, 
  Tag, 
  Upload, 
  Check, 
  Sparkles,
  Flame,
  Globe,
  Layers
} from 'lucide-react';

interface RecipeFormProps {
  initialData?: RecipeWithAuthorAndStats | null;
  isEdit?: boolean;
}

export const RecipeForm: React.FC<RecipeFormProps> = ({
  initialData,
  isEdit = false,
}) => {
  const router = useRouter();

  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [image, setImage] = useState(initialData?.image || '');
  const [cookingTime, setCookingTime] = useState(initialData?.cookingTime?.toString() || '30');
  const [difficulty, setDifficulty] = useState<Difficulty>(initialData?.difficulty || 'EASY');
  const [cuisine, setCuisine] = useState(initialData?.cuisine || 'Bengali Traditional');
  const [category, setCategory] = useState(initialData?.category || 'Dinner');
  const [status, setStatus] = useState<RecipeStatus>(initialData?.status || 'PUBLISHED');

  const [ingredients, setIngredients] = useState<string[]>(
    initialData?.ingredients?.length ? initialData.ingredients : ['']
  );
  const [instructions, setInstructions] = useState<string[]>(
    initialData?.instructions?.length ? initialData.instructions : ['']
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  // Image Upload Handler
  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setError('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      setIsUploading(false);

      if (data.url) {
        setImage(data.url);
      } else {
        setError(data.error || 'Failed to process image upload');
      }
    } catch (err) {
      setIsUploading(false);
      setError('Image upload failed');
    }
  };

  // Ingredient Handlers
  const handleIngredientChange = (index: number, val: string) => {
    const updated = [...ingredients];
    updated[index] = val;
    setIngredients(updated);
  };

  const addIngredient = () => {
    setIngredients([...ingredients, '']);
  };

  const removeIngredient = (index: number) => {
    if (ingredients.length <= 1) return;
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  // Instruction Handlers
  const handleInstructionChange = (index: number, val: string) => {
    const updated = [...instructions];
    updated[index] = val;
    setInstructions(updated);
  };

  const addInstruction = () => {
    setInstructions([...instructions, '']);
  };

  const removeInstruction = (index: number) => {
    if (instructions.length <= 1) return;
    setInstructions(instructions.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) return setError('Recipe title is required');
    if (!description.trim()) return setError('Description is required');
    if (!image.trim()) return setError('Recipe image is required');
    if (!cookingTime || parseInt(cookingTime, 10) <= 0) return setError('Please enter a valid cooking time');

    const cleanIngredients = ingredients.map(i => i.trim()).filter(Boolean);
    if (cleanIngredients.length === 0) return setError('At least one ingredient is required');

    const cleanInstructions = instructions.map(i => i.trim()).filter(Boolean);
    if (cleanInstructions.length === 0) return setError('At least one cooking step is required');

    setIsSubmitting(true);

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('image', image);
    formData.append('cookingTime', cookingTime);
    formData.append('difficulty', difficulty);
    formData.append('cuisine', cuisine);
    formData.append('category', category);
    formData.append('status', status);
    formData.append('ingredients', JSON.stringify(cleanIngredients));
    formData.append('instructions', JSON.stringify(cleanInstructions));

    let res;
    if (isEdit && initialData) {
      res = await updateRecipeAction(initialData.id, formData);
    } else {
      res = await createRecipeAction(formData);
    }

    setIsSubmitting(false);

    if (res.error) {
      setError(res.error);
    } else {
      router.push('/dashboard/recipes');
      router.refresh();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-white/95 backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-slate-200/80 shadow-glass">
      {error && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-bold flex items-center gap-2">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {/* Header Info */}
      <div className="border-b border-slate-100 pb-6 space-y-2">
        <div className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-800 text-xs font-black px-3.5 py-1 rounded-full border border-emerald-200">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>Afrin&apos;s Cooking Studio Editor</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
          {isEdit ? 'Refine & Polish Recipe' : 'Publish New Signature Dish'}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl font-normal">
          Craft step-by-step culinary stories, exact measurement ratios, and inspiring photos for food lovers.
        </p>
      </div>

      {/* Basic Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Recipe Title *"
          placeholder="e.g. Royal Shahi Mutton Dum Biryani"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <div className="space-y-1.5">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">Category Collection *</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 font-semibold"
          >
            {['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Vegetarian', 'Quick Meals', 'Healthy', 'Appetizer', 'Beverage'].map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <Input
          label="Cuisine & Regional Tradition *"
          placeholder="e.g. Bengali Traditional, Awadhi, Mediterranean, Pan-Asian"
          value={cuisine}
          onChange={(e) => setCuisine(e.target.value)}
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Cooking Time (Mins) *"
            type="number"
            min="1"
            value={cookingTime}
            onChange={(e) => setCookingTime(e.target.value)}
            icon={<Clock className="w-4 h-4 text-slate-400" />}
            required
          />

          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">Difficulty Grade *</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as Difficulty)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 font-semibold"
            >
              <option value="EASY">EASY (Everyday Home Cook)</option>
              <option value="MEDIUM">MEDIUM (Intermediate Technique)</option>
              <option value="HARD">HARD (Artisan Master Chef)</option>
            </select>
          </div>
        </div>
      </div>

      <TextArea
        label="The Story & Flavor Profile *"
        placeholder="Describe the aroma, memories, flavor notes, and the secret technique that makes this dish special..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={3}
        required
      />

      {/* Image Upload & Preview Card */}
      <div className="space-y-3 p-5 rounded-2xl bg-slate-50/70 border border-slate-200/80">
        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">Dish Hero Photography *</label>
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="w-full sm:w-2/3">
            <Input
              placeholder="Paste direct high-res Image URL (e.g. Unsplash URL)"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              icon={<ImageIcon className="w-4 h-4 text-slate-400" />}
            />
          </div>
          <div className="w-full sm:w-1/3 flex items-center justify-center">
            <label className="w-full flex items-center justify-center px-4 py-2.5 rounded-xl border-2 border-dashed border-emerald-300 bg-emerald-50/60 hover:bg-emerald-100/60 text-emerald-800 text-xs font-bold cursor-pointer transition">
              <Upload className="w-4 h-4 mr-2" />
              <span>{isUploading ? 'Uploading...' : 'Upload File'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageFileChange}
                className="hidden"
                disabled={isUploading}
              />
            </label>
          </div>
        </div>

        {/* Live Image Preview */}
        {image && (
          <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 mt-3 shadow-sm">
            <img src={image} alt="Preview" className="w-full h-full object-cover" />
            <span className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-amber-300 text-xs px-3 py-1 rounded-full font-bold border border-white/10">
              Live Image Preview
            </span>
          </div>
        )}
      </div>

      {/* Dynamic Ingredients Section */}
      <div className="space-y-4 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 font-display">
              <UtensilsCrossed className="w-5 h-5 text-emerald-600" />
              Ingredients &amp; Exact Measurements
            </h3>
            <p className="text-xs text-slate-400 font-medium">List each ingredient with quantity and preparation note</p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addIngredient}
            icon={<Plus className="w-4 h-4" />}
          >
            Add Ingredient
          </Button>
        </div>

        <div className="space-y-3">
          {ingredients.map((ing, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-black flex items-center justify-center shrink-0 border border-emerald-200">
                {idx + 1}
              </span>
              <Input
                placeholder={`e.g. 500g Fresh Boneless Mutton, cubed`}
                value={ing}
                onChange={(e) => handleIngredientChange(idx, e.target.value)}
              />
              {ingredients.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeIngredient(idx)}
                  className="p-2 text-slate-400 hover:text-rose-600 transition hover:bg-rose-50 rounded-xl cursor-pointer"
                  title="Remove Ingredient"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Dynamic Instructions Section */}
      <div className="space-y-4 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 font-display">
              <ChefHat className="w-5 h-5 text-amber-500" />
              Step-by-Step Culinary Walkthrough
            </h3>
            <p className="text-xs text-slate-400 font-medium">Clearly explain each technique, flame setting, and cooking time</p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addInstruction}
            icon={<Plus className="w-4 h-4" />}
          >
            Add Step
          </Button>
        </div>

        <div className="space-y-3">
          {instructions.map((step, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-xl bg-amber-100 text-amber-950 text-xs font-black flex items-center justify-center shrink-0 mt-2 border border-amber-200">
                {idx + 1}
              </span>
              <TextArea
                placeholder={`Step ${idx + 1} method (e.g. Heat pure ghee in a heavy-bottom pot and sauté the aromatics until golden brown...)`}
                value={step}
                onChange={(e) => handleInstructionChange(idx, e.target.value)}
                rows={2}
              />
              {instructions.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeInstruction(idx)}
                  className="p-2 text-slate-400 hover:text-rose-600 transition hover:bg-rose-50 rounded-xl mt-2 cursor-pointer"
                  title="Remove Step"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Recipe Status & Action Buttons */}
      <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Visibility:</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as RecipeStatus)}
            className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs font-black focus:outline-none focus:border-emerald-500"
          >
            <option value="PUBLISHED">PUBLISHED (Live in Public Cookbook)</option>
            <option value="DRAFT">DRAFT (Saved in My Private Studio)</option>
          </select>
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => router.back()}
            disabled={isSubmitting}
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            isLoading={isSubmitting}
            className="w-full sm:w-auto font-black"
            icon={<Check className="w-4 h-4" />}
          >
            {isEdit ? 'Save Changes' : 'Publish Dish to Cookbook'}
          </Button>
        </div>
      </div>
    </form>
  );
};
