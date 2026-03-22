import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",

  initialState: {
    loading: false,
    error: null,
    message: null,
    user: null,
  },

  reducers: {
    authStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    authSuccess: (state, action) => {
      state.loading = false;
      state.message = action.payload;
    },

    authFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    loginSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload;
    },

    logout: (state) => {
      state.user = null;
    },
  },
});

export const {
  authStart,
  authSuccess,
  authFail,
  loginSuccess,
  logout,
} = authSlice.actions;

export default authSlice.reducer;