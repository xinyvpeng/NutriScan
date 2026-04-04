import React from 'react';
import { render } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import Dashboard from '../../src/screens/Dashboard';
import userReducer from '../../src/store/slices/userSlice';
import foodReducer from '../../src/store/slices/foodSlice';

describe('Dashboard', () => {
  const today = new Date().toISOString().split('T')[0];
  const mockStore = configureStore({
    reducer: {
      user: userReducer,
      food: foodReducer,
    },
    preloadedState: {
      user: {
        name: 'John Doe',
        age: 30,
        gender: 'male' as 'male',
        height: 175,
        weight: 70,
        activityLevel: 'moderate' as 'moderate',
        goal: 'maintain' as 'maintain',
        targetCalories: 2500,
      },
      food: {
        records: [
          {
            id: '1',
            foodName: '米饭',
            category: 'grains',
            amount: 200,
            calories: 260,
            protein: 5.4,
            carbs: 56.4,
            fat: 0.6,
            mealTime: 'lunch' as 'lunch',
            recordDate: today,
          },
        ],
        loading: false,
        error: null,
      },
    },
  });

  it('renders user greeting', () => {
    const { getByText } = render(
      <Provider store={mockStore}>
        <Dashboard />
      </Provider>
    );

    expect(getByText('Hello, John Doe')).toBeTruthy();
  });

  it('displays calorie information', () => {
    const { getByText } = render(
      <Provider store={mockStore}>
        <Dashboard />
      </Provider>
    );

    expect(getByText('260')).toBeTruthy(); // Today's calories
    expect(getByText('目标: 2500 kcal')).toBeTruthy();
  });
});