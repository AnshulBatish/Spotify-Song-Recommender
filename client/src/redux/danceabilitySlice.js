import { createSlice } from "@reduxjs/toolkit";

const danceabilitySlice = createSlice({
  name: "danceability",
  initialState: 0,
  reducers: {
    setDanceability: (state, action) => {
      return action.payload; // Directly update the state with the payload
    },
  },
});

export const { setDanceability } = danceabilitySlice.actions;
export default danceabilitySlice.reducer;
export const selectDanceability = (state) => state.danceability; // Corrected selector
