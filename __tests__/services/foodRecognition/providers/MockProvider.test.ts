import MockProvider from '../../../../src/services/foodRecognition/providers/MockProvider';
import { RecognitionError } from '../../../../src/utils/errors';

describe('MockProvider', () => {
  let provider: MockProvider;
  
  beforeEach(() => {
    provider = new MockProvider();
  });
  
  it('should have correct metadata', () => {
    expect(provider.name).toBe('Mock (测试)');
    expect(provider.id).toBe('mock');
    expect(provider.requiresApiKey).toBe(false);
    expect(provider.supportedPlatforms).toEqual(['ios', 'android', 'web']);
  });
  
  it('should recognize food from image', async () => {
    const results = await provider.recognize('file://test.jpg');
    
    expect(results).toBeInstanceOf(Array);
    expect(results.length).toBeGreaterThan(0);
    results.forEach(result => {
      expect(result).toHaveProperty('name');
      expect(result).toHaveProperty('confidence');
      expect(result).toHaveProperty('category');
      expect(result.confidence).toBeGreaterThanOrEqual(0);
      expect(result.confidence).toBeLessThanOrEqual(1);
    });
  });
  
  it('should return suggestions', async () => {
    const suggestions = await provider.getSuggestions('苹果');
    
    expect(suggestions).toBeInstanceOf(Array);
    expect(suggestions.length).toBeGreaterThan(0);
    suggestions.forEach(suggestion => {
      expect(typeof suggestion).toBe('string');
    });
  });

  it('should return empty array for empty query', async () => {
    const suggestions = await provider.getSuggestions('');
    expect(suggestions).toEqual([]);
  });

  it('should return empty array for query with no matches', async () => {
    const suggestions = await provider.getSuggestions('xyz');
    expect(suggestions).toEqual([]);
  });

  it('should limit suggestions to MAX_SUGGESTIONS', async () => {
    const sliceSpy = jest.spyOn(Array.prototype, 'slice');
    await provider.getSuggestions('果');
    expect(sliceSpy).toHaveBeenCalledWith(0, 5);
    sliceSpy.mockRestore();
  });

  it('should sort recognition results by confidence descending', async () => {
    const results = await provider.recognize('file://test.jpg');
    for (let i = 1; i < results.length; i++) {
      expect(results[i].confidence).toBeLessThanOrEqual(results[i - 1].confidence);
    }
  });

  it('should throw RecognitionError when image URI contains error', async () => {
    await expect(provider.recognize('file://error.jpg')).rejects.toThrow(RecognitionError);
  });
});