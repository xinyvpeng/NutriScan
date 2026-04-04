import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import { ProviderType } from '../../services/foodRecognition/types';

interface ApiKeyConfig {
  googleVision?: string;
  clarifai?: string;
}

interface SettingsState {
  theme: 'light' | 'dark';
  notifications: boolean;
  reminderTime: string;
  unitSystem: 'metric' | 'imperial';
  recognitionProvider: ProviderType;
  apiKeys: ApiKeyConfig;
}

const initialState: SettingsState = {
  theme: 'light',
  notifications: true,
  reminderTime: '19:00',
  unitSystem: 'metric',
  recognitionProvider: 'mock',
  apiKeys: {},
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },
    toggleNotifications: (state) => {
      state.notifications = !state.notifications;
    },
    setReminderTime: (state, action: PayloadAction<string>) => {
      const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
      if (timeRegex.test(action.payload)) {
        state.reminderTime = action.payload;
      }
    },
    setUnitSystem: (state, action: PayloadAction<'metric' | 'imperial'>) => {
      state.unitSystem = action.payload;
    },
    setRecognitionProvider: (state, action: PayloadAction<ProviderType>) => {
      state.recognitionProvider = action.payload;
    },
    setApiKey: (state, action: PayloadAction<{ provider: string; key: string }>) => {
      const { provider, key } = action.payload;
      if (provider === 'google-vision') {
        state.apiKeys.googleVision = key;
      } else if (provider === 'clarifai') {
        state.apiKeys.clarifai = key;
      }
    },
    clearApiKey: (state, action: PayloadAction<string>) => {
      const provider = action.payload;
      if (provider === 'google-vision') {
        delete state.apiKeys.googleVision;
      } else if (provider === 'clarifai') {
        delete state.apiKeys.clarifai;
      }
    },
  },
});

export const { setTheme, toggleNotifications, setReminderTime, setUnitSystem, setRecognitionProvider, setApiKey, clearApiKey } = settingsSlice.actions;

export const selectSettings = (state: RootState) => state.settings;
export const selectTheme = (state: RootState) => state.settings.theme;
export const selectNotifications = (state: RootState) => state.settings.notifications;
export const selectReminderTime = (state: RootState) => state.settings.reminderTime;
export const selectUnitSystem = (state: RootState) => state.settings.unitSystem;
export const selectRecognitionProvider = (state: RootState) => state.settings.recognitionProvider;
export const selectApiKeys = (state: RootState) => state.settings.apiKeys;

export default settingsSlice.reducer;