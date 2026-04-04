import settingsReducer, { setTheme, toggleNotifications, setReminderTime, setUnitSystem, selectSettings, selectTheme, selectNotifications, selectReminderTime, selectUnitSystem } from '../../src/store/slices/settingsSlice';
import type { RootState } from '../../src/store/store';

describe('settingsSlice', () => {
  it('should handle setTheme', () => {
    const initialState = {
      theme: 'light' as const,
      notifications: true,
      reminderTime: '19:00',
      unitSystem: 'metric' as const,
    };

    const newState = settingsReducer(initialState, setTheme('dark'));

    expect(newState.theme).toBe('dark');
  });

  it('should handle toggleNotifications', () => {
    const initialState = {
      theme: 'light' as const,
      notifications: true,
      reminderTime: '19:00',
      unitSystem: 'metric' as const,
    };

    const newState = settingsReducer(initialState, toggleNotifications());

    expect(newState.notifications).toBe(false);
  });

  it('should handle setReminderTime', () => {
    const initialState = {
      theme: 'light' as const,
      notifications: true,
      reminderTime: '19:00',
      unitSystem: 'metric' as const,
    };

    const newState = settingsReducer(initialState, setReminderTime('20:00'));

    expect(newState.reminderTime).toBe('20:00');
  });

  it('should ignore invalid reminder time format', () => {
    const initialState = {
      theme: 'light' as const,
      notifications: true,
      reminderTime: '19:00',
      unitSystem: 'metric' as const,
    };

    const newState = settingsReducer(initialState, setReminderTime('invalid'));

    expect(newState.reminderTime).toBe('19:00');
  });

  it('should handle setUnitSystem', () => {
    const initialState = {
      theme: 'light' as const,
      notifications: true,
      reminderTime: '19:00',
      unitSystem: 'metric' as const,
    };

    const newState = settingsReducer(initialState, setUnitSystem('imperial'));

    expect(newState.unitSystem).toBe('imperial');
  });

  it('selectors return correct data', () => {
    const mockState: RootState = {
      user: {
        name: '',
        age: null,
        gender: null,
        height: null,
        weight: null,
        activityLevel: null,
        goal: null,
        targetCalories: null,
      },
      food: {
        records: [],
        loading: false,
        error: null,
      },
      settings: {
        theme: 'dark' as const,
        notifications: false,
        reminderTime: '21:00',
        unitSystem: 'imperial' as const,
      },
    };

    expect(selectSettings(mockState)).toEqual(mockState.settings);
    expect(selectTheme(mockState)).toBe('dark');
    expect(selectNotifications(mockState)).toBe(false);
    expect(selectReminderTime(mockState)).toBe('21:00');
    expect(selectUnitSystem(mockState)).toBe('imperial');
  });
});