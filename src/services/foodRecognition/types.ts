export interface RecognitionResult {
  name: string;
  confidence: number;
  category: string;
}

/**
 * Food recognition provider interface.
 * Providers should be instantiated with configuration (API keys, settings)
 * passed to their constructor or factory function.
 */
export interface FoodRecognitionProvider {
  /**
   * Recognize food items from an image.
   * @param imageUri - Local file URI (e.g., 'file://...') or base64 data URL
   * @returns Array of recognition results, sorted by confidence descending
   * @throws {RecognitionError} On recognition failure with appropriate error code
   */
  recognize(imageUri: string): Promise<RecognitionResult[]>;
  getSuggestions?(query: string): Promise<string[]>;
  
  /** Display name of the provider */
  readonly name: string;
  /** Unique identifier matching ProviderType (e.g., 'google-vision') */
  readonly id: string;
  /** Whether this provider requires an API key */
  readonly requiresApiKey: boolean;
  /** Platforms supported by this provider (web support is for React Native Web if enabled) */
  readonly supportedPlatforms: ('ios' | 'android' | 'web')[];
}

/**
 * Supported provider types. These values should match the `id` property
 * of FoodRecognitionProvider implementations.
 */
export type ProviderType = 'mock' | 'google-vision' | 'clarifai' | 'offline-ml';
