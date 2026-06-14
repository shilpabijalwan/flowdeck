import { createSlice } from "@reduxjs/toolkit";

const boardSlice = createSlice({
  name: "boardSlice",
  initialState: {
    boards: JSON.parse(localStorage.getItem("boards")) || [],
    allList: JSON.parse(localStorage.getItem("allList")) ||[],
    cards: [],
    subtasks: [],
  },
  reducers: {
    createBoard: (state, action) => {
      state.boards.push(action.payload);
    },
    createList: (state, action) => {
      state.allList.push(action.payload);
    },
    addCard: () => {},
    addSubTask: () => {},
  },
});

export default boardSlice.reducer;
export const { createBoard, addCard, createList, addSubTask } =
  boardSlice.actions;
