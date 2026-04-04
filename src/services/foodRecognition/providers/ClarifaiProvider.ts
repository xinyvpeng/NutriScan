// src/services/foodRecognition/providers/ClarifaiProvider.ts
import { FoodRecognitionProvider, RecognitionResult } from '../types';
import { RecognitionError } from '../../../utils/errors';

export default class ClarifaiProvider implements FoodRecognitionProvider {
  readonly name = 'Clarifai';
  readonly id = 'clarifai';
  readonly requiresApiKey = true;
  readonly supportedPlatforms: ('ios' | 'android' | 'web')[] = ['ios', 'android', 'web'];
  
  constructor(private apiKey: string | null) {}
  
  async recognize(imageUri: string): Promise<RecognitionResult[]> {
    if (!this.apiKey) {
      throw new RecognitionError('Clarifai API key is required', 'auth');
    }
    
    // TODO: Implement actual Clarifai API call
    console.log('Clarifai recognition called for:', imageUri);
    
    // Simulate API call
    await new Promise<void>(resolve => setTimeout(() => resolve(), 2000));
    
    // Return mock results for now
    return [
      { name: '面包', confidence: 0.82, category: 'grains' },
      { name: '鸡蛋', confidence: 0.79, category: 'protein' },
    ];
  }
  
  async getSuggestions(_query: string): Promise<string[]> {
    // TODO: Implement suggestions
    return [];
  }
}