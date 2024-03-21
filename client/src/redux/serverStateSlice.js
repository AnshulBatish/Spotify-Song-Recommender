import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  code: null,
  accessToken: null,
};

const serverStateSlice = createSlice({
  name: "serverState",
  initialState,
  reducers: {
    setCode: (state, action) => {
      console.log("====setCode:", action.payload);
      state.code = action.payload;
    },
    setAccessToken: (state, action) => {
      console.log("====setAccessToken:", action.payload);
      state.accessToken = action.payload;
    },
  },
});

console.log("== slice:", serverStateSlice);
export const { setCode, setAccessToken } = serverStateSlice.actions;
export default serverStateSlice.reducer;
export const selectServerState = (state) => state.serverState; // Corrected selector
