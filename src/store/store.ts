import { configureStore } from "@reduxjs/toolkit";

import tasksReducer from "./tasksSlice";

// Create Redux store
export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
});

// Types for Redux
export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
