export interface RecognitionResult {
  name: string;
  confidence: number;
  category: string;
}

export interface FoodRecognitionProvider {
  recognize(imageUri: string): Promise<RecognitionResult[]>;
  getSuggestions?(query: string): Promise<string[]>;
  
  readonly name: string;
  readonly id: string;
  readonly requiresApiKey: boolean;
  readonly supportedPlatforms: ('ios' | 'android' | 'web')[];
}

export type ProviderType = 'mock' | 'google-vision' | 'clarifai' | 'offline-ml';