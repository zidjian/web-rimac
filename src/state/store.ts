import { configureStore } from '@reduxjs/toolkit';
import quoteReducer from './useQuoteStore';

export const store = configureStore({
    reducer: {
        quote: quoteReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
