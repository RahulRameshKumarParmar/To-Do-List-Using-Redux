import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Filter {
    value: 'all' | 'completed' | 'pending';
}

const initialState:Filter = {
    value: 'all',
}

const filterSlice = createSlice({
    name: 'filter', 
    initialState,
    reducers: {
        changeValue: (state, action: PayloadAction<'all' | 'completed' | 'pending'>) => {
            state.value = action.payload;
        },
    }
})

export const {changeValue} = filterSlice.actions;
export default filterSlice.reducer;