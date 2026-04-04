import settingsReducer, { setTheme, toggleNotifications, setReminderTime, setUnitSystem, setRecognitionProvider, setApiKey, clearApiKey, selectSettings, selectTheme, selectNotifications, selectReminderTime, selectUnitSystem, selectRecognitionProvider, selectApiKeys } from '../../src/store/slices/settingsSlice';
import type { RootState } from '../../src/store/store';

describe('settingsSlice', () => {
  it('should handle setTheme', () => {
    const initialState = {
      theme: 'light' as const,
      notifications: true,
      reminderTime: '19:00',
      unitSystem: 'metric' as const,
      recognitionProvider: 'mock' as const,
      apiKeys: {},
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
      recognitionProvider: 'mock' as const,
      apiKeys: {},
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
      recognitionProvider: 'mock' as const,
      apiKeys: {},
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
      recognitionProvider: 'mock' as const,
      apiKeys: {},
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
      recognitionProvider: 'mock' as const,
      apiKeys: {},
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
        recognitionProvider: 'mock' as const,
        apiKeys: {},
      },
    };

    expect(selectSettings(mockState)).toEqual(mockState.settings);
    expect(selectTheme(mockState)).toBe('dark');
    expect(selectNotifications(mockState)).toBe(false);
    expect(selectReminderTime(mockState)).toBe('21:00');
    expect(selectUnitSystem(mockState)).toBe('imperial');
  });

  describe('settingsSlice extension', () => {
    const initialState = {
      theme: 'light' as const,
      notifications: true,
      reminderTime: '19:00',
      unitSystem: 'metric' as const,
      recognitionProvider: 'mock' as const,
      apiKeys: {},
    };
    
    it('should set recognition provider', () => {
      const action = setRecognitionProvider('google-vision');
      const state = settingsReducer(initialState, action);
      
      expect(state.recognitionProvider).toBe('google-vision');
    });
    
    it('should set API key for provider', () => {
      const action = setApiKey({ provider: 'google-vision', key: 'test-key' });
      const state = settingsReducer(initialState, action);
      
      expect(state.apiKeys.googleVision).toBe('test-key');
    });
    
    it('should clear API key for provider', () => {
      const stateWithKey = {
        ...initialState,
        apiKeys: { googleVision: 'test-key' },
      };
      
      const action = clearApiKey('google-vision');
      const state = settingsReducer(stateWithKey, action);
      
      expect(state.apiKeys.googleVision).toBeUndefined();
    });
    
    it('should select recognition provider', () => {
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
        settings: initialState,
      };
      
      expect(selectRecognitionProvider(mockState)).toBe('mock');
    });
    
    it('should select API keys', () => {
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
          ...initialState,
          apiKeys: { googleVision: 'test-key' },
        },
      };
      
      expect(selectApiKeys(mockState)).toEqual({ googleVision: 'test-key' });
    });
  });

});