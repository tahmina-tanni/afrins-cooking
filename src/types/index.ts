export type Role = 'USER' | 'ADMIN';
export type UserStatus = 'ACTIVE' | 'SUSPENDED';
export type RecipeStatus = 'PUBLISHED' | 'DRAFT' | 'HIDDEN';
export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
  image?: string | null;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
  image?: string | null;
  createdAt: string;
  updatedAt: string;
  _count?: {
    recipes: number;
    favorites: number;
    comments: number;
  };
}

export interface RecipeWithAuthorAndStats {
  id: string;
  title: string;
  description: string;
  image: string;
  ingredients: string[]; // parsed array
  instructions: string[]; // parsed array
  cookingTime: number;
  difficulty: Difficulty;
  cuisine: string;
  category: string;
  status: RecipeStatus;
  authorId: string;
  createdAt: string;
  updatedAt: string;
  author: {
    id: string;
    name: string;
    image?: string | null;
  };
  _count?: {
    comments: number;
    favorites: number;
    ratings: number;
  };
  avgRating: number;
  ratingCount: number;
  isFavorited?: boolean;
  userRating?: number | null;
}

export interface CommentWithUser {
  id: string;
  content: string;
  userId: string;
  recipeId: string;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    name: string;
    image?: string | null;
  };
}

export interface RecipeFilters {
  search?: string;
  category?: string;
  cuisine?: string;
  difficulty?: string;
  maxCookingTime?: number;
  sortBy?: 'newest' | 'rating' | 'quickest';
  page?: number;
  limit?: number;
}
