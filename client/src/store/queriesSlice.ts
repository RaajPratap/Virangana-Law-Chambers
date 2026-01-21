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
    console.log('DEBUG: loadQueriesFromStorage - raw localStorage value:', stored);
    if (stored) {
      const parsed = JSON.parse(stored);
      console.log('DEBUG: loadQueriesFromStorage - parsed queries:', parsed);
      console.log('DEBUG: loadQueriesFromStorage - number of queries:', parsed.length);
      return parsed;
    }
    console.log('DEBUG: loadQueriesFromStorage - no stored data found');
  } catch (error) {
    console.error('DEBUG: Error loading queries from localStorage:', error);
  }
  return [];
};

export const saveQueriesToStorage = (queries: Query[]): void => {
  try {
    console.log('DEBUG: saveQueriesToStorage - saving queries:', queries);
    console.log('DEBUG: saveQueriesToStorage - localStorage key:', LOCAL_STORAGE_KEY);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(queries));
    console.log('DEBUG: saveQueriesToStorage - successfully saved to localStorage');
  } catch (error) {
    console.error('DEBUG: Error saving queries to localStorage:', error);
  }
};

export const loadCurrentEmailFromStorage = (): string | null => {
  try {
    const email = localStorage.getItem(LOCAL_STORAGE_EMAIL_KEY);
    console.log('DEBUG: loadCurrentEmailFromStorage - loaded email:', email);
    return email;
  } catch (error) {
    console.error('DEBUG: Error loading current email from localStorage:', error);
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
      console.log('DEBUG: addQuery reducer - action.payload:', action.payload);
      const newQuery: Query = {
        ...action.payload,
        // Use provided ID (from MongoDB) or generate a new one
        id: action.payload.id || crypto.randomUUID(),
        submittedAt: new Date().toISOString(),
      };
      console.log('DEBUG: addQuery reducer - newQuery with ID:', newQuery.id);
      console.log('DEBUG: addQuery reducer - ID source:', action.payload.id ? 'provided (MongoDB)' : 'generated (crypto.randomUUID)');
      state.userQueries.unshift(newQuery);
      console.log('DEBUG: addQuery reducer - updated state.userQueries:', state.userQueries);
      saveQueriesToStorage(state.userQueries);
      
      if (newQuery.email && !state.currentEmail) {
        console.log('DEBUG: addQuery reducer - setting currentEmail:', newQuery.email);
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
