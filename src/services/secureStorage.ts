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

export { remove as delete };