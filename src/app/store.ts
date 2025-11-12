import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../features/todo/todoSlice';
import themeReducer from '../features/theme.Slice';
import filterReducer from '../features/filterSlice';

export const store = configureStore({
  reducer: {
    todo: todoReducer,
    theme: themeReducer,
    filter: filterReducer,
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;