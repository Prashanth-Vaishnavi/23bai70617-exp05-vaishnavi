import { createSlice } from "@reduxjs/toolkit";

const reportsSlice = createSlice({
  name: "reports",
  initialState: [],
  reducers: {
    addReport: (state, action) => {
      state.push(action.payload);
    },
    removeReport: (state, action) => {
      return state.filter((report) => report.id !== action.payload);
    },
  },
});

export const { addReport, removeReport } = reportsSlice.actions;
export default reportsSlice.reducer;