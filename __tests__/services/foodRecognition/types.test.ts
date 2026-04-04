import { ProviderType, RecognitionResult } from '../../../src/services/foodRecognition/types';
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
});

describe('RecognitionError', () => {
  it('should create RecognitionError with code and message', () => {
    const error = new RecognitionError('Network error', 'network');
    
    expect(error.message).toBe('Network error');
    expect(error.code).toBe('network');
    expect(error).toBeInstanceOf(Error);
  });
});