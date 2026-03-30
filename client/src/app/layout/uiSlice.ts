import { createSlice } from "@reduxjs/toolkit";

const getIntialSDarkMode = ()=> {
   const storeDarkMode = localStorage.getItem("darkMode");

   return storeDarkMode ? JSON.parse(storeDarkMode) : true;
}

export const uiSlice = createSlice({
  name: "ui",
  initialState: {
    isLoading: false,
    isDarkMode: getIntialSDarkMode()
  },
  reducers: {
    startLoading: (state) => {
      state.isLoading = true;
    },
    stopLoading: (state) => {
      state.isLoading = false;
    },

    setDarkMode: (state) => {
      localStorage.setItem("darkMode", JSON.stringify(!state.isDarkMode))
      state.isDarkMode = !state.isDarkMode
    }
  },
});

export const { startLoading, stopLoading, setDarkMode } = uiSlice.actions;
