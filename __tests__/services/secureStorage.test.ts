import * as Keychain from 'react-native-keychain';
import { STORAGE_TYPE } from 'react-native-keychain';
import * as secureStorage from '../../src/services/secureStorage';

jest.mock('react-native-keychain');

describe('secureStorage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('set', () => {
    it('should store a value with given key', async () => {
      const mockSetGenericPassword = Keychain.setGenericPassword as jest.MockedFunction<
        typeof Keychain.setGenericPassword
      >;
      mockSetGenericPassword.mockResolvedValue({
        service: 'test-key',
        storage: STORAGE_TYPE.AES_GCM_NO_AUTH,
      });

      await secureStorage.set('test-key', 'test-value');

      expect(mockSetGenericPassword).toHaveBeenCalledTimes(1);
      expect(mockSetGenericPassword).toHaveBeenCalledWith(
        'test-key',
        'test-value',
        expect.objectContaining({
          accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
        })
      );
    });

    it('should throw error when keychain fails', async () => {
      const mockSetGenericPassword = Keychain.setGenericPassword as jest.MockedFunction<
        typeof Keychain.setGenericPassword
      >;
      const testError = new Error('Keychain error');
      mockSetGenericPassword.mockRejectedValue(testError);

      await expect(secureStorage.set('test-key', 'test-value')).rejects.toThrow('Keychain error');
    });
  });

  describe('get', () => {
    it('should retrieve value for existing key', async () => {
      const mockGetGenericPassword = Keychain.getGenericPassword as jest.MockedFunction<
        typeof Keychain.getGenericPassword
      >;
      mockGetGenericPassword.mockResolvedValue({
        username: 'test-key',
        password: 'test-value',
        service: 'test-key',
        storage: STORAGE_TYPE.AES_GCM_NO_AUTH,
      });

      const result = await secureStorage.get('test-key');

      expect(mockGetGenericPassword).toHaveBeenCalledTimes(1);
      expect(mockGetGenericPassword).toHaveBeenCalledWith(
        expect.objectContaining({
          service: 'test-key',
        })
      );
      expect(result).toBe('test-value');
    });

    it('should return null for non-existent key', async () => {
      const mockGetGenericPassword = Keychain.getGenericPassword as jest.MockedFunction<
        typeof Keychain.getGenericPassword
      >;
      mockGetGenericPassword.mockResolvedValue(false);

      const result = await secureStorage.get('non-existent');

      expect(result).toBeNull();
    });

    it('should throw error when keychain fails', async () => {
      const mockGetGenericPassword = Keychain.getGenericPassword as jest.MockedFunction<
        typeof Keychain.getGenericPassword
      >;
      const testError = new Error('Keychain error');
      mockGetGenericPassword.mockRejectedValue(testError);

      await expect(secureStorage.get('test-key')).rejects.toThrow('Keychain error');
    });
  });

  describe('delete', () => {
    it('should delete value for existing key', async () => {
      const mockResetGenericPassword = Keychain.resetGenericPassword as jest.MockedFunction<
        typeof Keychain.resetGenericPassword
      >;
      mockResetGenericPassword.mockResolvedValue(true);

      await secureStorage.delete('test-key');

      expect(mockResetGenericPassword).toHaveBeenCalledTimes(1);
      expect(mockResetGenericPassword).toHaveBeenCalledWith(
        expect.objectContaining({
          service: 'test-key',
        })
      );
    });

    it('should throw error when keychain fails', async () => {
      const mockResetGenericPassword = Keychain.resetGenericPassword as jest.MockedFunction<
        typeof Keychain.resetGenericPassword
      >;
      const testError = new Error('Keychain error');
      mockResetGenericPassword.mockRejectedValue(testError);

      await expect(secureStorage.delete('test-key')).rejects.toThrow('Keychain error');
    });
  });

  describe('clear', () => {
    it('should clear all stored values', async () => {
      const mockResetGenericPassword = Keychain.resetGenericPassword as jest.MockedFunction<
        typeof Keychain.resetGenericPassword
      >;
      mockResetGenericPassword.mockResolvedValue(true);

      await secureStorage.clear();

      expect(mockResetGenericPassword).toHaveBeenCalledTimes(1);
      expect(mockResetGenericPassword).toHaveBeenCalledWith();
    });

    it('should throw error when keychain fails', async () => {
      const mockResetGenericPassword = Keychain.resetGenericPassword as jest.MockedFunction<
        typeof Keychain.resetGenericPassword
      >;
      const testError = new Error('Keychain error');
      mockResetGenericPassword.mockRejectedValue(testError);

      await expect(secureStorage.clear()).rejects.toThrow('Keychain error');
    });
  });
});