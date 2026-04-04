import { FoodRecognitionProvider, RecognitionResult } from '../types';
import { RecognitionError } from '../../../utils/errors';

const MOCK_FOODS = [
  { name: '苹果', confidence: 0.95, category: 'fruits' },
  { name: '香蕉', confidence: 0.92, category: 'fruits' },
  { name: '面包', confidence: 0.88, category: 'grains' },
  { name: '米饭', confidence: 0.85, category: 'grains' },
  { name: '鸡胸肉', confidence: 0.90, category: 'protein' },
  { name: '鸡蛋', confidence: 0.93, category: 'protein' },
  { name: '牛奶', confidence: 0.87, category: 'dairy' },
  { name: '西兰花', confidence: 0.80, category: 'vegetables' },
];

const RECOGNITION_DELAY_MS = 1500;
const SUGGESTION_DELAY_MS = 300;
const MAX_SUGGESTIONS = 5;
const MAX_CONFIDENCE = 0.95;
const CONFIDENCE_VARIANCE = 0.1;
const CONFIDENCE_VARIANCE_HALF = CONFIDENCE_VARIANCE / 2;

/**
 * Mock provider for food recognition, used for testing and development.
 * Simulates recognition delays and returns predefined food items with slight confidence variations.
 */
export default class MockProvider implements FoodRecognitionProvider {
  readonly name = 'Mock (测试)';
  readonly id = 'mock';
  readonly requiresApiKey = false;
  readonly supportedPlatforms: ('ios' | 'android' | 'web')[] = ['ios', 'android', 'web'];

  /**
   * Simulates food recognition from an image.
   * @param _imageUri - Local file URI (ignored in mock)
   * @returns Array of recognition results, sorted by confidence descending
   * @throws {RecognitionError} If image URI contains 'error' (simulated error for testing)
   */
  async recognize(_imageUri: string): Promise<RecognitionResult[]> {
    if (_imageUri.includes('error')) {
      throw new RecognitionError('Simulated recognition error for testing', 'api');
    }
    
    await new Promise<void>(resolve => setTimeout(() => resolve(), RECOGNITION_DELAY_MS));
    
    return MOCK_FOODS
      .map(food => ({
        ...food,
        confidence: Math.min(MAX_CONFIDENCE, food.confidence + (Math.random() * CONFIDENCE_VARIANCE - CONFIDENCE_VARIANCE_HALF)),
      }))
      .sort((a, b) => b.confidence - a.confidence);
  }

  /**
   * Returns food name suggestions based on query.
   * @param query - Search string
   * @returns Array of food names matching query, limited to MAX_SUGGESTIONS
   */
  async getSuggestions(query: string): Promise<string[]> {
    if (!query) return [];
    
    await new Promise<void>(resolve => setTimeout(() => resolve(), SUGGESTION_DELAY_MS));
    
    return MOCK_FOODS
      .filter(food => food.name.toLowerCase().includes(query.toLowerCase()))
      .map(food => food.name)
      .slice(0, MAX_SUGGESTIONS);
  }
}