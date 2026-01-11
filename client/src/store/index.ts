import { configureStore } from '@reduxjs/toolkit';
import queriesReducer from './queriesSlice';

export const store = configureStore({
  reducer: {
    queries: queriesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['queries/addQuery', 'queries/removeQuery', 'queries/clearQueries', 'queries/setCurrentEmail'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
