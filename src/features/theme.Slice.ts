import { createSlice } from "@reduxjs/toolkit";

interface Mode {
    mode: 'light' | 'dark';
}

const initialState: Mode = {
    mode: localStorage.getItem('theme') as 'light' | 'dark' || 'light'
}

const themeSlice = createSlice({
    name: 'theme',
    initialState,
    reducers: {
        changeTheme: ((state) => {
            state.mode = state.mode === 'light' ? 'dark' : 'light'
            localStorage.setItem("theme", state.mode);
        }),
    },
});

export const {changeTheme} = themeSlice.actions;
export default themeSlice.reducer;