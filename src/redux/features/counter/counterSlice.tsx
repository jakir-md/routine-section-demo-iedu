import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    count: 0
}

export const counterSlice = createSlice({
    name: "countered",
    initialState,
    reducers: {
        increment: (state) => {
            state.count += 1;
        },
        decrement: (state) => {
            state.count -= 1;
        },
        incrementByAmount: (state, action) => {
            state.count += action.payload.amount;
        }
    }
})

// console.log(counterSlice.reducer);
export const {increment, decrement, incrementByAmount} = counterSlice.actions;
export default counterSlice.reducer;