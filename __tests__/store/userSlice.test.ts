import userReducer, { setUserProfile, selectUser, selectUserName, selectUserAge, selectUserGender, selectUserHeight, selectUserWeight, selectUserActivityLevel, selectUserGoal, selectUserTargetCalories } from '../../src/store/slices/userSlice';
import type { RootState } from '../../src/store/store';

describe('userSlice', () => {
  it('should handle setUserProfile', () => {
    const initialState = {
      name: '',
      age: null,
      gender: null,
      height: null,
      weight: null,
      activityLevel: null,
      goal: null,
      targetCalories: null,
    };

    const newState = userReducer(
      initialState,
      setUserProfile({ name: 'John', age: 30, weight: 70 })
    );

    expect(newState.name).toBe('John');
    expect(newState.age).toBe(30);
    expect(newState.weight).toBe(70);
  });

  it('selectors return correct data', () => {
    const mockState: RootState = {
      user: {
        name: 'Alice',
        age: 25,
        gender: 'female' as const,
        height: 165,
        weight: 60,
        activityLevel: 'moderate' as const,
        goal: 'maintain' as const,
        targetCalories: 2000,
      },
      food: {
        records: [],
        loading: false,
        error: null,
      },
      settings: {
        theme: 'dark' as const,
        notifications: false,
        reminderTime: '20:00',
        unitSystem: 'imperial' as const,
        recognitionProvider: 'mock' as const,
        apiKeys: {},
      },
    };

    expect(selectUser(mockState)).toEqual(mockState.user);
    expect(selectUserName(mockState)).toBe('Alice');
    expect(selectUserAge(mockState)).toBe(25);
    expect(selectUserGender(mockState)).toBe('female');
    expect(selectUserHeight(mockState)).toBe(165);
    expect(selectUserWeight(mockState)).toBe(60);
    expect(selectUserActivityLevel(mockState)).toBe('moderate');
    expect(selectUserGoal(mockState)).toBe('maintain');
    expect(selectUserTargetCalories(mockState)).toBe(2000);
  });
});