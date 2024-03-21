import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tracks: [],
  containsTrack: null,
};

const trackSlice = createSlice({
  name: "tracks",
  initialState: initialState,
  reducers: {
    addTrack: (state, action) => {
      state.tracks.push(action.payload);
    },
    removeTrack: (state, action) => {
      const payload = action.payload;
      state.tracks = state.tracks.filter((track) => track !== payload);
    },
  },
});

// Selector function to check if a track ID is contained in the state array
export const selectContainsTrack = (state, payload) => {
  if (!Array.isArray(state)) {
    return false;
  }
  const containsTrack = state.includes(payload);
  return containsTrack;
};

export const { addTrack, removeTrack } = trackSlice.actions;
export default trackSlice.reducer;
export const selectTracks = trackSlice.selectSlice;
