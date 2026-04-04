// src/services/foodRecognition/providers/GoogleVisionProvider.ts
import { FoodRecognitionProvider, RecognitionResult } from '../types';
import { RecognitionError } from '../../../utils/errors';

export default class GoogleVisionProvider implements FoodRecognitionProvider {
  readonly name = 'Google Vision';
  readonly id = 'google-vision';
  readonly requiresApiKey = true;
  readonly supportedPlatforms: ('ios' | 'android' | 'web')[] = ['ios', 'android', 'web'];
  
  constructor(private apiKey: string | null) {}
  
  async recognize(imageUri: string): Promise<RecognitionResult[]> {
    if (!this.apiKey) {
      throw new RecognitionError('Google Vision API key is required', 'auth');
    }
    
    // TODO: Implement actual Google Vision API call
    console.log('Google Vision recognition called for:', imageUri);
    
    // Simulate API call
    await new Promise<void>(resolve => setTimeout(() => resolve(), 2000));
    
    // Return mock results for now
    return [
      { name: '苹果', confidence: 0.85, category: 'fruits' },
      { name: '香蕉', confidence: 0.78, category: 'fruits' },
    ];
  }
  
  async getSuggestions(_query: string): Promise<string[]> {
    // TODO: Implement suggestions
    return [];
  }
}