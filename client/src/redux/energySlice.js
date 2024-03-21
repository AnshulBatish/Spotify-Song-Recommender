import { createSlice } from "@reduxjs/toolkit";

const energySlice = createSlice({
  name: "energy",
  initialState: 0,
  reducers: {
    setEnergy: (state, action) => {
      return action.payload; // Directly update the state with the payload
    },
  },
});

export const { setEnergy } = energySlice.actions;
export default energySlice.reducer;
export const selectEnergy = (state) => state.energy; // Corrected selector
