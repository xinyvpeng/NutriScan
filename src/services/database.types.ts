export interface FoodRecordDB {
  id?: number;
  user_id: number;
  food_name: string;
  category: string;
  amount: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  meal_time: string;
  record_date: string;
  created_at: string;
}

export interface FoodNutritionDB {
  id?: number;
  food_name: string;
  category: string;
  calories_per_100g: number;
  protein_per_100g: number;
  carbs_per_100g: number;
  fat_per_100g: number;
}

export interface UserDB {
  id?: number;
  name: string | null;
  age: number | null;
  gender: string | null;
  height: number | null;
  weight: number | null;
  activity_level: string | null;
  goal: string | null;
  target_calories: number | null;
  created_at: string;
}

export interface FoodRecordCamel {
  id?: string;
  userId?: number;
  foodName: string;
  category: string;
  amount: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  mealTime: string;
  recordDate: string;
}

export interface UserProfileCamel {
  id?: number;
  name: string | null;
  age: number | null;
  gender: 'male' | 'female' | null;
  height: number | null;
  weight: number | null;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | null;
  goal: 'lose' | 'maintain' | 'gain' | null;
  targetCalories: number | null;
}

export function mapFoodRecordToDB(
  record: FoodRecordCamel,
): Omit<FoodRecordDB, 'id' | 'created_at'> {
  return {
    user_id: record.userId ?? 1,
    food_name: record.foodName,
    category: record.category,
    amount: record.amount,
    calories: record.calories,
    protein: record.protein,
    carbs: record.carbs,
    fat: record.fat,
    meal_time: record.mealTime,
    record_date: record.recordDate,
  };
}

export function mapFoodRecordFromDB(record: FoodRecordDB): FoodRecordCamel {
  return {
    id: record.id?.toString(),
    userId: record.user_id,
    foodName: record.food_name,
    category: record.category,
    amount: record.amount,
    calories: record.calories,
    protein: record.protein,
    carbs: record.carbs,
    fat: record.fat,
    mealTime: record.meal_time,
    recordDate: record.record_date,
  };
}

export function mapUserProfileToDB(
  profile: UserProfileCamel,
): Omit<UserDB, 'id' | 'created_at'> {
  return {
    name: profile.name,
    age: profile.age,
    gender: profile.gender,
    height: profile.height,
    weight: profile.weight,
    activity_level: profile.activityLevel,
    goal: profile.goal,
    target_calories: profile.targetCalories,
  };
}
