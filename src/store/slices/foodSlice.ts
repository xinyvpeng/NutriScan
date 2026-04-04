import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../store';

interface FoodRecord {
  id: string;
  foodName: string;
  category: string;
  amount: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  mealTime: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  recordDate: string;
}

interface FoodState {
  records: FoodRecord[];
  loading: boolean;
  error: string | null;
}

const initialState: FoodState = {
  records: [],
  loading: false,
  error: null,
};

const foodSlice = createSlice({
  name: 'food',
  initialState,
  reducers: {
    addFoodRecord: (state, action: PayloadAction<FoodRecord>) => {
      const index = state.records.findIndex(record => record.id === action.payload.id);
      if (index >= 0) {
        state.records[index] = action.payload;
      } else {
        state.records.push(action.payload);
      }
    },
    removeFoodRecord: (state, action: PayloadAction<string>) => {
      state.records = state.records.filter(record => record.id !== action.payload);
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { addFoodRecord, removeFoodRecord, setLoading, setError } = foodSlice.actions;

export const selectFood = (state: RootState) => state.food;
export const selectFoodRecords = (state: RootState) => state.food.records;
export const selectFoodLoading = (state: RootState) => state.food.loading;
export const selectFoodError = (state: RootState) => state.food.error;

export default foodSlice.reducer;