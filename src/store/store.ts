import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import foodReducer from './slices/foodSlice';
import settingsReducer from './slices/settingsSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    food: foodReducer,
    settings: settingsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;