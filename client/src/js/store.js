import { configureStore } from '@reduxjs/toolkit';
// Importer vos reducers (ex: authReducer)
// import authReducer from './features/authSlice';

export const store = configureStore({
  reducer: {
    // auth: authReducer,
  },
});