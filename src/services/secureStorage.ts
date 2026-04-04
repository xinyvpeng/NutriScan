import * as Keychain from 'react-native-keychain';

const ACCESSIBILITY = Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY;

export async function set(key: string, value: string): Promise<void> {
  const result = await Keychain.setGenericPassword(key, value, {
    accessible: ACCESSIBILITY,
    service: key,
  });
  if (!result) {
    throw new Error('Failed to store value in keychain');
  }
}

export async function get(key: string): Promise<string | null> {
  try {
    const result = await Keychain.getGenericPassword({
      service: key,
    });
    if (result === false) {
      return null;
    }
    return result.password;
  } catch (error) {
    throw error;
  }
}

export async function remove(key: string): Promise<void> {
  const result = await Keychain.resetGenericPassword({
    service: key,
  });
  if (!result) {
    throw new Error('Failed to delete value from keychain');
  }
}

export async function clear(): Promise<void> {
  const result = await Keychain.resetGenericPassword();
  if (!result) {
    throw new Error('Failed to clear keychain');
  }
}

const API_KEY_PREFIX = 'nutriscan_apikey_';

export async function setSecureApiKey(providerId: string, apiKey: string): Promise<boolean> {
  try {
    await set(`${API_KEY_PREFIX}${providerId}`, apiKey);
    return true;
  } catch (error) {
    console.error('Failed to set API key:', error);
    return false;
  }
}

export async function getSecureApiKey(providerId: string): Promise<string | null> {
  return get(`${API_KEY_PREFIX}${providerId}`);
}

export async function deleteSecureApiKey(providerId: string): Promise<boolean> {
  try {
    await remove(`${API_KEY_PREFIX}${providerId}`);
    return true;
  } catch (error) {
    console.error('Failed to delete API key:', error);
    return false;
  }
}

export { remove as delete };