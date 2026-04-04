import { ProviderType, RecognitionResult, FoodRecognitionProvider } from '../../../src/services/foodRecognition/types';
import { RecognitionError } from '../../../src/utils/errors';

describe('Provider types', () => {
  it('should define ProviderType union', () => {
    const mock: ProviderType = 'mock';
    const google: ProviderType = 'google-vision';
    const clarifai: ProviderType = 'clarifai';
    
    expect(mock).toBe('mock');
    expect(google).toBe('google-vision');
    expect(clarifai).toBe('clarifai');
  });
  
  it('should define RecognitionResult interface', () => {
    const result: RecognitionResult = {
      name: '苹果',
      confidence: 0.95,
      category: 'fruits'
    };
    
    expect(result.name).toBe('苹果');
    expect(result.confidence).toBe(0.95);
    expect(result.category).toBe('fruits');
  });

  it('should allow ProviderType values as provider id', () => {
    const providerTypes: ProviderType[] = ['mock', 'google-vision', 'clarifai', 'offline-ml'];
    
    providerTypes.forEach(id => {
      const provider: FoodRecognitionProvider = {
        name: `Provider ${id}`,
        id,
        requiresApiKey: false,
        supportedPlatforms: ['ios', 'android'],
        recognize: async (_imageUri: string) => [],
        getSuggestions: async (_query: string) => [],
      };
      
      expect(provider.id).toBe(id);
    });
  });
});

describe('RecognitionError', () => {
  it('should create RecognitionError with code and message', () => {
    const error = new RecognitionError('Network error', 'network');
    
    expect(error.message).toBe('Network error');
    expect(error.code).toBe('network');
    expect(error).toBeInstanceOf(Error);
  });

  it('should support all error codes', () => {
    const codes = [
      'network', 'auth', 'api', 'validation',
      'timeout', 'quota_exceeded', 'invalid_input', 'unknown',
      'rate_limit', 'service_unavailable', 'unsupported_image', 'model_error'
    ] as const;
    
    codes.forEach(code => {
      const error = new RecognitionError(`Test ${code}`, code);
      expect(error.code).toBe(code);
    });
  });
});

describe('FoodRecognitionProvider interface', () => {
  it('should be implementable with required properties', () => {
    const mockProvider: FoodRecognitionProvider = {
      name: 'Test Provider',
      id: 'test',
      requiresApiKey: false,
      supportedPlatforms: ['ios', 'android'],
      recognize: async (_imageUri: string) => [],
      getSuggestions: async (_query: string) => [],
    };
    
    expect(mockProvider.name).toBe('Test Provider');
    expect(mockProvider.id).toBe('test');
    expect(mockProvider.requiresApiKey).toBe(false);
    expect(mockProvider.supportedPlatforms).toEqual(['ios', 'android']);
    expect(mockProvider.recognize).toBeDefined();
    expect(mockProvider.getSuggestions).toBeDefined();
  });
});
