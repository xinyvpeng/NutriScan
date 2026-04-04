import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../store';

interface SettingsState {
  theme: 'light' | 'dark';
  notifications: boolean;
  reminderTime: string;
  unitSystem: 'metric' | 'imperial';
}

const initialState: SettingsState = {
  theme: 'light',
  notifications: true,
  reminderTime: '19:00',
  unitSystem: 'metric',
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
  },
});

export const { setTheme, toggleNotifications, setReminderTime, setUnitSystem } = settingsSlice.actions;

export const selectSettings = (state: RootState) => state.settings;
export const selectTheme = (state: RootState) => state.settings.theme;
export const selectNotifications = (state: RootState) => state.settings.notifications;
export const selectReminderTime = (state: RootState) => state.settings.reminderTime;
export const selectUnitSystem = (state: RootState) => state.settings.unitSystem;

export default settingsSlice.reducer;