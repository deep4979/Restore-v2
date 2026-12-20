import { createSlice } from "@reduxjs/toolkit";

const getInitialDarkMode = () => {
  const storedDarkMode = localStorage.getItem('darkMode');
  return storedDarkMode ? JSON.parse(storedDarkMode) : false;
}
export const uiSlice = createSlice({
    name: 'ui',
    initialState: {
        loading: false,
        darkMode: getInitialDarkMode()
    },
    reducers: {
        startLoading: (state) => {
            state.loading = true;
        },
        stopLoading: (state) => {
            state.loading = false;
        },
        setDarkMode: (state) => {
                localStorage.setItem('darkMode', JSON.stringify(!state.darkMode));
                state.darkMode = !state.darkMode;

        }
    },
});

export const { startLoading, stopLoading, setDarkMode } = uiSlice.actions;