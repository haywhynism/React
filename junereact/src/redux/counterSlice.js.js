import { createSlice } from "@reduxjs/toolkit";


export const counterSlice = createSlice({
    name: 'counter',
    initialState: {
        count: 0,
        allStudent: [],
    },

    reducers: {
        increment: (state) => { state.count++ }
    }
});

export const {increment} = counterSlice.actions


export default counterSlice.reducer;