// __tests__/services/foodRecognition.test.ts
import { recognizeFoodFromImage, getFoodSuggestions } from '../../src/services/foodRecognition';

// Mock the provider factory
jest.mock('../../src/services/foodRecognition/factory', () => ({
  getFoodRecognitionProvider: jest.fn().mockResolvedValue({
    recognize: jest.fn().mockResolvedValue([
      { name: '测试食物', confidence: 0.9, category: 'test' }
    ]),
    getSuggestions: jest.fn().mockResolvedValue(['测试建议']),
  }),
}));

describe('Food Recognition Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  
  describe('recognizeFoodFromImage', () => {
    it('should recognize food from image URI', async () => {
      const results = await recognizeFoodFromImage('file://test.jpg');
      
      expect(results).toHaveLength(1);
      expect(results[0].name).toBe('测试食物');
      expect(results[0].confidence).toBe(0.9);
    });
    
    it('should handle empty results', async () => {
      const { getFoodRecognitionProvider } = require('../../src/services/foodRecognition/factory');
      getFoodRecognitionProvider.mockResolvedValueOnce({
        recognize: jest.fn().mockResolvedValue([]),
      });
      
      const results = await recognizeFoodFromImage('file://empty.jpg');
      
      expect(results).toHaveLength(0);
    });
  });
  
  describe('getFoodSuggestions', () => {
    it('should return food suggestions for query', async () => {
      const suggestions = await getFoodSuggestions('测试');
      
      expect(suggestions).toHaveLength(1);
      expect(suggestions[0]).toBe('测试建议');
    });
    
    it('should return empty array for empty query', async () => {
      const { getFoodRecognitionProvider } = require('../../src/services/foodRecognition/factory');
      getFoodRecognitionProvider.mockResolvedValueOnce({
        recognize: jest.fn().mockResolvedValue([]),
      });
      
      const suggestions = await getFoodSuggestions('');
      
      expect(suggestions).toHaveLength(0);
    });
  });
});