import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import database, { mapFoodRecordFromDB, mapFoodRecordToDB, FoodRecordCamel } from '../../services/database';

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

export const loadFoodRecords = createAsyncThunk(
  'food/loadFoodRecords',
  async () => {
    await database.initialize();
    const records = await database.getAllFoodRecords();
    return records.map(record => {
      const mapped = mapFoodRecordFromDB(record);
      return {
        id: mapped.id!,
        foodName: mapped.foodName,
        category: mapped.category,
        amount: mapped.amount,
        calories: mapped.calories,
        protein: mapped.protein,
        carbs: mapped.carbs,
        fat: mapped.fat,
        mealTime: mapped.mealTime as 'breakfast' | 'lunch' | 'dinner' | 'snack',
        recordDate: mapped.recordDate,
      };
    });
  }
);

export const saveFoodRecord = createAsyncThunk(
  'food/saveFoodRecord',
  async (record: FoodRecord, { rejectWithValue }) => {
    try {
      await database.initialize();
      const user = await database.getUserProfile();
      const userId = user?.id || 1;
      
      const dbRecord: Omit<FoodRecordCamel, 'id'> = {
        userId,
        foodName: record.foodName,
        category: record.category,
        amount: record.amount,
        calories: record.calories,
        protein: record.protein,
        carbs: record.carbs,
        fat: record.fat,
        mealTime: record.mealTime,
        recordDate: record.recordDate,
      };
      
      await database.addFoodRecord(mapFoodRecordToDB(dbRecord));
      return record;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (__) {
      return rejectWithValue('Failed to save food record');
    }
  }
);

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
  extraReducers: (builder) => {
    builder
      .addCase(loadFoodRecords.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadFoodRecords.fulfilled, (state, action) => {
        state.records = action.payload;
        state.loading = false;
      })
      .addCase(loadFoodRecords.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load records';
      })
      .addCase(saveFoodRecord.fulfilled, (state, action) => {
        state.records.push(action.payload);
      });
  },
});

export const { addFoodRecord, removeFoodRecord, setLoading, setError } = foodSlice.actions;

export const selectFood = (state: RootState) => state.food;
export const selectFoodRecords = (state: RootState) => state.food.records;
export const selectFoodLoading = (state: RootState) => state.food.loading;
export const selectFoodError = (state: RootState) => state.food.error;

export default foodSlice.reducer;