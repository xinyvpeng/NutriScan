import { FoodRecognitionProvider, RecognitionResult } from '../types';

const mockFoods = [
  { name: '苹果', confidence: 0.95, category: 'fruits' },
  { name: '香蕉', confidence: 0.92, category: 'fruits' },
  { name: '面包', confidence: 0.88, category: 'grains' },
  { name: '米饭', confidence: 0.85, category: 'grains' },
  { name: '鸡胸肉', confidence: 0.90, category: 'protein' },
  { name: '鸡蛋', confidence: 0.93, category: 'protein' },
  { name: '牛奶', confidence: 0.87, category: 'dairy' },
  { name: '西兰花', confidence: 0.80, category: 'vegetables' },
];

export default class MockProvider implements FoodRecognitionProvider {
  readonly name = 'Mock (测试)';
  readonly id = 'mock';
  readonly requiresApiKey = false;
  readonly supportedPlatforms: ('ios' | 'android' | 'web')[] = ['ios', 'android', 'web'];

  async recognize(_imageUri: string): Promise<RecognitionResult[]> {
    await new Promise(resolve => setTimeout(() => resolve(undefined), 1500));
    
    return mockFoods
      .map(food => ({
        ...food,
        confidence: Math.min(0.95, food.confidence + (Math.random() * 0.1 - 0.05)),
      }))
      .sort((a, b) => b.confidence - a.confidence);
  }

  async getSuggestions(query: string): Promise<string[]> {
    if (!query) return [];
    
    await new Promise(resolve => setTimeout(() => resolve(undefined), 300));
    
    return mockFoods
      .filter(food => food.name.toLowerCase().includes(query.toLowerCase()))
      .map(food => food.name)
      .slice(0, 5);
  }
}