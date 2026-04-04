import MockProvider from '../../../../src/services/foodRecognition/providers/MockProvider';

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
});