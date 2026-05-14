import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const KEY = 'arrows_session_token';

export async function getToken(): Promise<string | null> {
  if (Platform.OS === 'web') {
    try {
      return typeof window !== 'undefined' ? window.localStorage.getItem(KEY) : null;
    } catch {
      return null;
    }
  }
  try {
    return await SecureStore.getItemAsync(KEY);
  } catch {
    return null;
  }
}

export async function setToken(token: string): Promise<void> {
  if (Platform.OS === 'web') {
    try {
      if (typeof window !== 'undefined') window.localStorage.setItem(KEY, token);
    } catch {}
    return;
  }
  try {
    await SecureStore.setItemAsync(KEY, token);
  } catch {}
}

export async function clearToken(): Promise<void> {
  if (Platform.OS === 'web') {
    try {
      if (typeof window !== 'undefined') window.localStorage.removeItem(KEY);
    } catch {}
    return;
  }
  try {
    await SecureStore.deleteItemAsync(KEY);
  } catch {}
}
