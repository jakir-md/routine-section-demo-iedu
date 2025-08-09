import { configureStore } from "@reduxjs/toolkit";
import counterReducer from './features/counter/counterSlice';

export const Store = configureStore({
    reducer:{
        countered: counterReducer
    }
});

export type RootState = ReturnType<typeof Store.getState>;
export type AppDispatch = typeof Store.dispatch;