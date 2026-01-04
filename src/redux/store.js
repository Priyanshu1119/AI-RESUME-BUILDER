import { configureStore } from "@reduxjs/toolkit";

const authReducer = (state = { user: null, token: null }, action) => {
  switch (action.type) {
    default:
      return state;
  }
};

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});
