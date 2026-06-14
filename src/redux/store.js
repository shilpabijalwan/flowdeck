import { combineReducers, configureStore } from "@reduxjs/toolkit";
import boardSlice from "../Slices/boardSlice";

const rootReducer = combineReducers({
  boardSlice,
});

export const store = configureStore({
  reducer: rootReducer,
});
