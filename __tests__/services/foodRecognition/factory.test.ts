// __tests__/services/foodRecognition/factory.test.ts
import { getFoodRecognitionProvider } from '../../../src/services/foodRecognition/factory';
import MockProvider from '../../../src/services/foodRecognition/providers/MockProvider';

// Mock secure storage
jest.mock('../../../src/services/secureStorage', () => ({
  getSecureApiKey: jest.fn().mockResolvedValue('test-key'),
}));

describe('Provider Factory', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  
  it('should return MockProvider for mock type', async () => {
    const provider = await getFoodRecognitionProvider('mock');
    
    expect(provider).toBeInstanceOf(MockProvider);
    expect(provider.id).toBe('mock');
  });
  
  it('should return MockProvider for undefined type', async () => {
    const provider = await getFoodRecognitionProvider();
    
    expect(provider).toBeInstanceOf(MockProvider);
  });
  
  it('should load API key for google-vision provider', async () => {
    const { getSecureApiKey } = require('../../../src/services/secureStorage');
    
    await getFoodRecognitionProvider('google-vision');
    
    expect(getSecureApiKey).toHaveBeenCalledWith('google-vision');
  });
});