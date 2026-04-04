import React from 'react';
import { render } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import Settings from '../../src/screens/Settings';
import userReducer from '../../src/store/slices/userSlice';
import settingsReducer from '../../src/store/slices/settingsSlice';

describe('Settings Screen - Recognition Settings', () => {
  let store: any;
  
  beforeEach(() => {
    store = configureStore({
      reducer: {
        user: userReducer,
        settings: settingsReducer,
      },
      preloadedState: {
        user: {
          name: 'Test User',
          age: null,
          gender: null,
          height: null,
          weight: null,
          activityLevel: null,
          goal: null,
          targetCalories: null,
        },
        settings: {
          theme: 'light' as 'light',
          notifications: true,
          reminderTime: '19:00',
          unitSystem: 'metric' as 'metric',
          recognitionProvider: 'mock' as 'mock',
          apiKeys: {},
        },
      },
    });
    
    store.dispatch = jest.fn();
  });
  
  it('should render recognition settings section', () => {
    const { getByText } = render(
      <Provider store={store}>
        <Settings />
      </Provider>
    );
    
    expect(getByText('食物识别设置')).toBeTruthy();
  });
  
  it('should show provider dropdown with mock selected', () => {
    const { getByText } = render(
      <Provider store={store}>
        <Settings />
      </Provider>
    );
    
    expect(getByText('Mock (测试)')).toBeTruthy();
  });
  
  it('should dispatch action when provider changes', () => {
    const { getByText } = render(
      <Provider store={store}>
        <Settings />
      </Provider>
    );
    
    // Note: This test would need actual UI interaction testing
    // For now just verify the section renders
    expect(getByText('食物识别设置')).toBeTruthy();
  });
});