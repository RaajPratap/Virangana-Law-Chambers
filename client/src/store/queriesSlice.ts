import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from './index';

export interface Query {
  id: string;
  email: string;
  name: string;
  practiceArea: string;
  submittedAt: string;
}

export interface QueriesState {
  userQueries: Query[];
  currentEmail: string | null;
}

const LOCAL_STORAGE_KEY = 'jhansiLawQueries';
const LOCAL_STORAGE_EMAIL_KEY = 'jhansiLawCurrentEmail';

export const loadQueriesFromStorage = (): Query[] => {
  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading queries from localStorage:', error);
  }
  return [];
};

export const saveQueriesToStorage = (queries: Query[]): void => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(queries));
  } catch (error) {
    console.error('Error saving queries to localStorage:', error);
  }
};

export const loadCurrentEmailFromStorage = (): string | null => {
  try {
    return localStorage.getItem(LOCAL_STORAGE_EMAIL_KEY);
  } catch (error) {
    console.error('Error loading current email from localStorage:', error);
    return null;
  }
};

export const saveCurrentEmailToStorage = (email: string | null): void => {
  try {
    if (email) {
      localStorage.setItem(LOCAL_STORAGE_EMAIL_KEY, email);
    } else {
      localStorage.removeItem(LOCAL_STORAGE_EMAIL_KEY);
    }
  } catch (error) {
    console.error('Error saving current email to localStorage:', error);
  }
};

const initialState: QueriesState = {
  userQueries: loadQueriesFromStorage(),
  currentEmail: loadCurrentEmailFromStorage(),
};

const queriesSlice = createSlice({
  name: 'queries',
  initialState,
  reducers: {
    addQuery: (state, action: PayloadAction<Omit<Query, 'submittedAt'> & { id?: string }>) => {
      const newQuery: Query = {
        ...action.payload,
        id: action.payload.id || crypto.randomUUID(),
        submittedAt: new Date().toISOString(),
      };
      state.userQueries.unshift(newQuery);
      saveQueriesToStorage(state.userQueries);
      
      if (newQuery.email && !state.currentEmail) {
        state.currentEmail = newQuery.email;
        saveCurrentEmailToStorage(newQuery.email);
      }
    },
    removeQuery: (state, action: PayloadAction<string>) => {
      state.userQueries = state.userQueries.filter(query => query.id !== action.payload);
      saveQueriesToStorage(state.userQueries);
    },
    clearQueries: (state) => {
      state.userQueries = [];
      saveQueriesToStorage([]);
    },
    setCurrentEmail: (state, action: PayloadAction<string | null>) => {
      state.currentEmail = action.payload;
      saveCurrentEmailToStorage(action.payload);
    },
  },
});

export const { addQuery, removeQuery, clearQueries, setCurrentEmail } = queriesSlice.actions;

export const selectUserQueries = (state: RootState): Query[] => state.queries.userQueries;

export const selectHasQueries = (state: RootState): boolean => state.queries.userQueries.length > 0;

export const selectCurrentEmail = (state: RootState): string | null => state.queries.currentEmail;

export const selectQueryCount = (state: RootState): number => state.queries.userQueries.length;

export default queriesSlice.reducer;
