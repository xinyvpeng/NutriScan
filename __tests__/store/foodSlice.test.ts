import foodReducer, { addFoodRecord, removeFoodRecord, setLoading, setError, selectFood, selectFoodRecords, selectFoodLoading, selectFoodError } from '../../src/store/slices/foodSlice';
import type { RootState } from '../../src/store/store';

describe('foodSlice', () => {
  it('should handle addFoodRecord', () => {
    const initialState = {
      records: [],
      loading: false,
      error: null,
    };

    const newRecord = {
      id: '1',
      foodName: 'Apple',
      category: 'Fruit',
      amount: 100,
      calories: 52,
      protein: 0.3,
      carbs: 14,
      fat: 0.2,
      mealTime: 'snack' as const,
      recordDate: '2024-01-01',
    };

    const newState = foodReducer(initialState, addFoodRecord(newRecord));

    expect(newState.records).toHaveLength(1);
    expect(newState.records[0].foodName).toBe('Apple');
  });

  it('should replace existing record when adding duplicate id', () => {
    const initialState = {
      records: [
        {
          id: '1',
          foodName: 'Apple',
          category: 'Fruit',
          amount: 100,
          calories: 52,
          protein: 0.3,
          carbs: 14,
          fat: 0.2,
          mealTime: 'snack' as const,
          recordDate: '2024-01-01',
        },
      ],
      loading: false,
      error: null,
    };

    const updatedRecord = {
      id: '1',
      foodName: 'Big Apple',
      category: 'Fruit',
      amount: 200,
      calories: 104,
      protein: 0.6,
      carbs: 28,
      fat: 0.4,
      mealTime: 'lunch' as const,
      recordDate: '2024-01-02',
    };

    const newState = foodReducer(initialState, addFoodRecord(updatedRecord));

    expect(newState.records).toHaveLength(1);
    expect(newState.records[0].foodName).toBe('Big Apple');
    expect(newState.records[0].amount).toBe(200);
  });

  it('should handle removeFoodRecord', () => {
    const initialState = {
      records: [
        {
          id: '1',
          foodName: 'Apple',
          category: 'Fruit',
          amount: 100,
          calories: 52,
          protein: 0.3,
          carbs: 14,
          fat: 0.2,
          mealTime: 'snack' as const,
          recordDate: '2024-01-01',
        },
        {
          id: '2',
          foodName: 'Banana',
          category: 'Fruit',
          amount: 120,
          calories: 105,
          protein: 1.3,
          carbs: 27,
          fat: 0.4,
          mealTime: 'breakfast' as const,
          recordDate: '2024-01-01',
        },
      ],
      loading: false,
      error: null,
    };

    const newState = foodReducer(initialState, removeFoodRecord('1'));

    expect(newState.records).toHaveLength(1);
    expect(newState.records[0].id).toBe('2');
  });

  it('should handle setLoading', () => {
    const initialState = {
      records: [],
      loading: false,
      error: null,
    };

    const newState = foodReducer(initialState, setLoading(true));

    expect(newState.loading).toBe(true);
  });

  it('should handle setError', () => {
    const initialState = {
      records: [],
      loading: false,
      error: null,
    };

    const newState = foodReducer(initialState, setError('Something went wrong'));

    expect(newState.error).toBe('Something went wrong');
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
        records: [
          {
            id: '1',
            foodName: 'Apple',
            category: 'Fruit',
            amount: 100,
            calories: 52,
            protein: 0.3,
            carbs: 14,
            fat: 0.2,
            mealTime: 'snack' as const,
            recordDate: '2024-01-01',
          },
        ],
        loading: true,
        error: 'Some error',
      },
      settings: {
        theme: 'light',
        notifications: true,
        reminderTime: '19:00',
        unitSystem: 'metric',
        recognitionProvider: 'mock',
        apiKeys: {},
      },
    };

    expect(selectFood(mockState)).toEqual(mockState.food);
    expect(selectFoodRecords(mockState)).toEqual(mockState.food.records);
    expect(selectFoodLoading(mockState)).toBe(true);
    expect(selectFoodError(mockState)).toBe('Some error');
  });
});