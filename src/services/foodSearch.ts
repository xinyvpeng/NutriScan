// src/services/foodSearch.ts
// 本地食物搜索服务

import database from './database';

export interface FoodSearchResult {
  id: string;
  name: string;
  brand?: string;
  calories: number; // 每100g
  protein: number;
  carbs: number;
  fat: number;
  image?: string;
  category?: string;
}

const PAGE_SIZE = 20;

/**
 * 搜索食物（仅本地数据库）
 * @param query 搜索关键词
 * @param category 可选的食物分类
 * @returns 食物搜索结果列表
 */
export const searchFoods = async (
  query: string,
  category?: string,
): Promise<FoodSearchResult[]> => {
  if (!query || query.trim().length === 0) {
    return [];
  }

  try {
    const searchTerm = query.trim().toLowerCase();

    // 获取本地营养数据库
    const nutritionDatabase = await database.getNutritionDatabase();

    // 过滤匹配的食物
    const matchingFoods = nutritionDatabase.filter(
      food =>
        food.food_name.toLowerCase().includes(searchTerm) &&
        (!category ||
          food.category?.toLowerCase().includes(category.toLowerCase())),
    );

    // 转换为搜索结果格式
    return matchingFoods
      .map(food => ({
        id: `local_${food.food_name}`,
        name: food.food_name,
        brand: undefined,
        calories: food.calories_per_100g,
        protein: food.protein_per_100g,
        carbs: food.carbs_per_100g,
        fat: food.fat_per_100g,
        image: undefined,
        category: food.category,
      }))
      .slice(0, PAGE_SIZE);
  } catch (error) {
    console.error('Local food search error:', error);
    return [];
  }
};

/**
 * 根据条形码获取食物信息（已禁用）
 * @param barcode 条形码
 * @returns 食物信息
 */
export const getFoodByBarcode = async (
  _barcode: string,
): Promise<FoodSearchResult | null> => {
  console.log('条形码扫描功能已禁用，请使用本地数据库搜索');
  return null;
};

/**
 * 获取所有食物分类
 * @returns 分类列表
 */
export const getFoodCategories = async (): Promise<string[]> => {
  try {
    const nutritionDatabase = await database.getNutritionDatabase();
    const categories = new Set<string>();

    nutritionDatabase.forEach(food => {
      if (food.category) {
        categories.add(food.category);
      }
    });

    return Array.from(categories).sort();
  } catch (error) {
    console.error('Get food categories error:', error);
    return [];
  }
};

export default {
  searchFoods,
  getFoodByBarcode,
  getFoodCategories,
};
