
export enum MealTime {
  BREAKFAST = '아침',
  LUNCH = '점심',
  DINNER = '저녁'
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  prepTime: string;
  ingredients: string[];
  instructions: string[];
  calories?: string;
}

export interface RecipeResponse {
  recipes: Recipe[];
}
