/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../src/App';

// Mock database service to avoid SQLite initialization
jest.mock('../src/services/database', () => ({
  __esModule: true,
  default: {
    initialize: jest.fn(() => Promise.resolve()),
    close: jest.fn(),
    getNutritionData: jest.fn(() => Promise.resolve(null)),
    addFoodRecord: jest.fn(() => Promise.resolve(1)),
    getFoodRecordsByDate: jest.fn(() => Promise.resolve([])),
  },
}));

// Mock nutrition data utility
jest.mock('../src/services/nutritionData', () => ({
  __esModule: true,
  calculateNutrition: jest.fn(() => Promise.resolve({
    calories: 100,
    protein: 10,
    carbs: 20,
    fat: 5,
  })),
  searchFoods: jest.fn(() => Promise.resolve([])),
}));

test('renders correctly', async () => {
  await ReactTestRenderer.act(async () => {
    ReactTestRenderer.create(<App />);
  });
});
