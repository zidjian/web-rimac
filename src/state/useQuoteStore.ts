import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { iPlans } from '../types/iPlan';

interface User {
    name: string;
    lastName: string;
    birthDay: string;
}

interface SelectedPlan extends iPlans {
    originalPrice?: number;
}

interface QuoteState {
    // Informacion de QuotePage
    typeDocument: string;
    document: string;
    cellphone: string;
    termsPrivacy: boolean;
    termsCommunications: boolean;
    user: User;
    
    // Informacion de PlanPage
    target: string;
    plan: SelectedPlan | null;
}

const initialState: QuoteState = {
    typeDocument: '',
    document: '',
    cellphone: '',
    termsPrivacy: false,
    termsCommunications: false,
    user: {
        name: '',
        lastName: '',
        birthDay: '',
    },
    target: '',
    plan: null,
};

const quoteSlice = createSlice({
    name: 'quote',
    initialState,
    reducers: {
        setTypeDocument: (state, action: PayloadAction<string>) => {
            state.typeDocument = action.payload;
        },
        setDocument: (state, action: PayloadAction<string>) => {
            state.document = action.payload;
        },
        setCellphone: (state, action: PayloadAction<string>) => {
            state.cellphone = action.payload;
        },
        setTermsPrivacy: (state, action: PayloadAction<boolean>) => {
            state.termsPrivacy = action.payload;
        },
        setTermsCommunications: (state, action: PayloadAction<boolean>) => {
            state.termsCommunications = action.payload;
        },
        setUser: (state, action: PayloadAction<Partial<User>>) => {
            state.user = { ...state.user, ...action.payload };
        },
        setTarget: (state, action: PayloadAction<string>) => {
            state.target = action.payload;
        },
        setPlan: (state, action: PayloadAction<SelectedPlan | null>) => {
            state.plan = action.payload;
        },
        setQuoteData: (state, action: PayloadAction<Partial<QuoteState>>) => {
            return { ...state, ...action.payload };
        },
        resetQuote: () => initialState,
    },
});

export const {
    setTypeDocument,
    setDocument,
    setCellphone,
    setTermsPrivacy,
    setTermsCommunications,
    setUser,
    setTarget,
    setPlan,
    setQuoteData,
    resetQuote,
} = quoteSlice.actions;

export default quoteSlice.reducer;
