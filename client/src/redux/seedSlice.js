import { createSlice } from "@reduxjs/toolkit";

const seedSlice = createSlice({
  name: "seeds",
  initialState: 0,
  reducers: {
    incrementSeedCount: (state, action) => {
      if (state < 5) {
        return state + 1; // Return the new state value
      }
      return state; // Return the unchanged state
    },
    decrementSeedCount: (state, action) => {
      return state - 1; // Return the new state value
    },
  },
});

export const { incrementSeedCount, decrementSeedCount } = seedSlice.actions;
export default seedSlice.reducer;
export const selectSeed = (state) => state.seeds; // Corrected selector
