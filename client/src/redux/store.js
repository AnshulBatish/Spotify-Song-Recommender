import { configureStore } from "@reduxjs/toolkit";
import serverStateReducer from "./serverStateSlice";
import trackReducer from "./trackSlice";
import artistReducer from "./artistSlice";
import seedReducer from "./seedSlice";
import genreReducer from "./genreSlice";
import danceabilityReducer from "./danceabilitySlice";
import energyReducer from "./energySlice";

const store = configureStore({
    reducer: {
        serverState: serverStateReducer,
        tracks: trackReducer,
        artists: artistReducer,
        genres: genreReducer,
        danceability: danceabilityReducer,
        energy: energyReducer,
        seeds: seedReducer,
    }
});

store.subscribe(() => {
    console.log("=== store:", store.getState());
});

export default store;