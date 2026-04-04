import database from './database';

export interface NutritionInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export const calculateNutrition = async (
  foodName: string,
  amount: number
): Promise<NutritionInfo | null> => {
  const data = await database.getNutritionData(foodName);
  if (!data) return null;

  const factor = amount / 100;
  return {
    calories: Math.round(data.calories_per_100g * factor),
    protein: Math.round(data.protein_per_100g * factor * 10) / 10,
    carbs: Math.round(data.carbs_per_100g * factor * 10) / 10,
    fat: Math.round(data.fat_per_100g * factor * 10) / 10,
  };
};

export const searchFoods = async (_query: string): Promise<any[]> => {
  // This will be implemented in Task 6
  return [];
};