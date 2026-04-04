import { createSlice, PayloadAction } from '@reduxjs/toolkit';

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
      state.records.push(action.payload);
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
export default foodSlice.reducer;