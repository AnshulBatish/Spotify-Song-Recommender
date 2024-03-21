import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  artists: [],
  containsArtist: null,
};

const artistSlice = createSlice({
  name: "artists",
  initialState: initialState,
  reducers: {
    addArtist: (state, action) => {
      state.artists.push(action.payload);
    },
    removeArtist: (state, action) => {
        const payload = action.payload;
        state.artists = state.artists.filter((track) => track !== payload);
    },
  },
});

// Selector function to check if a artist ID is contained in the state array
export const selectContainsArtist = (state, payload) => {
  if (!Array.isArray(state)) {
    return false;
  }
  const containsArtist = state.includes(payload);
  return containsArtist;
};

export const { addArtist, removeArtist } = artistSlice.actions;
export default artistSlice.reducer;
export const selectArtists = artistSlice.selectSlice;
