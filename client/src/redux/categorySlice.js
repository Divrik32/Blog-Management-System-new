import { createSlice } from "@reduxjs/toolkit";

const categorySlice = createSlice({
  name: "category",

  initialState: {
    loading: false,
    error: null,
    categories: [],
  },

  reducers: {
    categoryStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    categorySuccess: (state, action) => {
      state.loading = false;
      state.categories = action.payload;
    },

    categoryFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  categoryStart,
  categorySuccess,
  categoryFail,
} = categorySlice.actions;

export default categorySlice.reducer;