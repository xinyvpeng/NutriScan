// src/services/foodRecognition/factory.ts
import { FoodRecognitionProvider, ProviderType } from './types';
import { getSecureApiKey } from '../secureStorage';
import MockProvider from './providers/MockProvider';
import GoogleVisionProvider from './providers/GoogleVisionProvider';
import ClarifaiProvider from './providers/ClarifaiProvider';

export const getFoodRecognitionProvider = async (
  providerType: ProviderType = 'mock'
): Promise<FoodRecognitionProvider> => {
  switch (providerType) {
    case 'mock':
      return new MockProvider();
    case 'google-vision':
      const googleApiKey = await getSecureApiKey('google-vision');
      return new GoogleVisionProvider(googleApiKey);
    case 'clarifai':
      const clarifaiApiKey = await getSecureApiKey('clarifai');
      return new ClarifaiProvider(clarifaiApiKey);
    default:
      console.warn(`Unknown provider type: ${providerType}, falling back to mock`);
      return new MockProvider();
  }
};