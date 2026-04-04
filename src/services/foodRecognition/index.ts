// src/services/foodRecognition/index.ts
import { getFoodRecognitionProvider } from './factory';
import { RecognitionResult } from './types';

export * from './types';

export const recognizeFoodFromImage = async (imageUri: string): Promise<RecognitionResult[]> => {
  const provider = await getFoodRecognitionProvider();
  return provider.recognize(imageUri);
};

export const getFoodSuggestions = async (query: string): Promise<string[]> => {
  const provider = await getFoodRecognitionProvider();
  return provider.getSuggestions?.(query) ?? [];
};