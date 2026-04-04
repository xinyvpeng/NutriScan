import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../store';

interface UserState {
  name: string;
  age: number | null;
  gender: 'male' | 'female' | null;
  height: number | null;
  weight: number | null;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | null;
  goal: 'lose' | 'maintain' | 'gain' | null;
  targetCalories: number | null;
}

const initialState: UserState = {
  name: '',
  age: null,
  gender: null,
  height: null,
  weight: null,
  activityLevel: null,
  goal: null,
  targetCalories: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserProfile: (state, action: PayloadAction<Partial<UserState>>) => {
      return { ...state, ...action.payload };
    },
    clearUserProfile: () => initialState,
  },
});

export const { setUserProfile, clearUserProfile } = userSlice.actions;

export const selectUser = (state: RootState) => state.user;
export const selectUserName = (state: RootState) => state.user.name;
export const selectUserAge = (state: RootState) => state.user.age;
export const selectUserGender = (state: RootState) => state.user.gender;
export const selectUserHeight = (state: RootState) => state.user.height;
export const selectUserWeight = (state: RootState) => state.user.weight;
export const selectUserActivityLevel = (state: RootState) => state.user.activityLevel;
export const selectUserGoal = (state: RootState) => state.user.goal;
export const selectUserTargetCalories = (state: RootState) => state.user.targetCalories;

export default userSlice.reducer;