import userReducer, { setUserProfile } from '../../src/store/slices/userSlice';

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
});