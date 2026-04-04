// __tests__/services/foodRecognition/integration.test.ts
import { recognizeFoodFromImage, getFoodSuggestions } from '../../../src/services/foodRecognition';

// Mock provider factory
jest.mock('../../../src/services/foodRecognition/factory', () => ({
  getFoodRecognitionProvider: jest.fn().mockResolvedValue({
    recognize: jest.fn().mockResolvedValue([
      { name: '苹果', confidence: 0.95, category: 'fruits' }
    ]),
    getSuggestions: jest.fn().mockResolvedValue(['苹果', '香蕉']),
  }),
}));

describe('Public API Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  
  it('should recognize food via public API', async () => {
    const results = await recognizeFoodFromImage('file://test.jpg');
    
    expect(results).toHaveLength(1);
    expect(results[0].name).toBe('苹果');
  });
  
  it('should get suggestions via public API', async () => {
    const suggestions = await getFoodSuggestions('苹果');
    
    expect(suggestions).toHaveLength(2);
    expect(suggestions).toContain('苹果');
  });
});