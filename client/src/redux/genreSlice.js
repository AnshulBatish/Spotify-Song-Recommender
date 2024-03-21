import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  genres: [],
  containsGenre: null,
};

const genreSlice = createSlice({
  name: "genres",
  initialState: initialState,
  reducers: {
    addGenre: (state, action) => {
      const payload = action.payload;
      const containsGenre = state.genres.includes(payload);

      if (!containsGenre) {
        state.genres.push(action.payload);
      }
    },
    removeGenre: (state, action) => {
      const payload = action.payload;
      state.genres = state.genres.filter((genre) => genre !== payload);
    },
  },
});

// Selector function to check if a track ID is contained in the state array
export const selectContainsGenre = (state, payload) => {
//   console.log("STATE: ", state.genres);
//   console.log("PAYLOAD: ", payload);

  if (!Array.isArray(state.genres)) {
    return false;
  }
  const containsGenre = state.genres.includes(payload);

//   console.log("CONTAINS GENRE:", containsGenre);
  return containsGenre;
};

export const { addGenre, removeGenre } = genreSlice.actions;
export default genreSlice.reducer;
export const selectGenres = genreSlice.selectSlice;
