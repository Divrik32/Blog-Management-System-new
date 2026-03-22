import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import categoryReducer from "./categorySlice";
import blogReducer from "./blogSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    category: categoryReducer,
    // blog: blogReducer,
  },
});