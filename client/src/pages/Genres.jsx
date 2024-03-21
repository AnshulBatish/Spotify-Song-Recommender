import React, { useEffect, useState } from "react";
import { Button, Container, Form } from "react-bootstrap";
import { css } from "@emotion/react";
import SpotifyWebApi from "spotify-web-api-node";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { selectServerState } from "../redux/serverStateSlice";
import { Chip } from "@mui/material";
import {
  decrementSeedCount,
  incrementSeedCount,
  selectSeed,
} from "../redux/seedSlice";
import { removeGenre } from "../redux/genreSlice";

const spotifyApi = new SpotifyWebApi({
  clientId: "9d349a0ed03d4074a19dfca7997748c8",
});

const containerStyles = css`
  display: flex;
  flex-direction: column;
  padding: 50px; /* Apply padding directly */
  margin-bottom: 100px;

  .title {
    font-weight: bold;
  }
`;

const genreSearchResultsStyles = css`
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  justify-content: center;
  margin-top: 20px;
`;

const chipStyle = css`
  height: 100px;
  font-size: 30px;
  width: fit-content;
  border: "5px solid black";
  box-shadow: 10px 10px 5px #000000;
  font-weight: bold;
  transition: transform 0.2s; /* Animation */

  :hover {
    transform: scale(
      1.1
    ); /* (150% zoom - Note: if the zoom is too large, it will go outside of the viewport) */
  }
`;

const bottomSheet = css`
  display: flex;
  flex-direction: row;
  justify-content: center; /* Center content horizontally */
  align-items: center; /* Center content vertically */
  background-color: black;
  width: 100vw;
  position: fixed; /* Fixed position to cover the entire screen */
  bottom: 0; /* Align to bottom of the screen */
  left: 0; /* Align to left of the screen */
`;

export default function Genres() {
  const serverState = useSelector(selectServerState);
  const accessToken = serverState.accessToken; // Access
  const dispatch = useDispatch();

  const navigate = useNavigate();

  console.log("-----------GENRES");
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isDataFetched, setIsDataFetched] = useState(false); // Track if data has been fetched

  useEffect(() => {
    // If there is no access token, return
    if (!accessToken) return navigate("/login");
    spotifyApi.setAccessToken(accessToken);
  }, [accessToken]);

  useEffect(() => {
    if (!accessToken) return navigate("/login");
    // Fetch data only if it hasn't been fetched yet
    if (!isDataFetched) {
      spotifyApi.getAvailableGenreSeeds().then((res) => {
        console.log("Get available genres seeds", res.body);
        setSearchResults(
          res.body.genres.map((genre, index) => {
            return {
              id: index,
              name: genre,
            };
          })
        );
        setIsDataFetched(true); // Set data fetched flag
      });
    }
  }, [accessToken]);

  const filteredGenres = searchResults.filter((genre) =>
    genre.name.toLowerCase().includes(search.toLowerCase())
  );

  const seedCount = useSelector(selectSeed);

  const handleChipClick = (color) => {
    dispatch(incrementSeedCount());
    if (seedCount < 5) {
      dispatch(addTrack(track.id));
      setCheckedState(true);
      color = "green";
    } else {
      setCheckedState(false); // Prevent toggling the checkbox
      alert(
        "You've reached the maximum number of selections! You can add 5 tracks, artists, and genres combined."
      );
    }
  };

  const handleDelete = (color) => {
    console.info("You clicked the delete icon.");
    dispatch(removeGenre(genre.name));
    dispatch(decrementSeedCount());
    setCheckedState(false);
    color = color;
  };

  return (
    <Container css={containerStyles}>
      <h1 className="title">Genres</h1>
      <Form.Control
        type="search"
        placeholder="Search Genres"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ border: "3px solid", padding: "10px" }}
      />

      <div css={genreSearchResultsStyles}>
        {filteredGenres.map((genre) => {
          // Generate a random number between 0 and 4 for color selection
          var colorID = Math.floor(Math.random() * 5);
          // Define an array of colors
          const colors = [
            "#1de9b6",
            "#d500f9",
            "#ff3d00",
            "#2196f3",
            "#ffc400",
          ]; // Example colors
          // Use the colorID to select a color from the array
          const color = colors[colorID];

          // Set the text color of the chip depending on the colorID for better readability
          const textColor = colorID === 1 || colorID === 2 ? "white" : "black";
          // Render the Chip component with the selected color
          return (
            <Chip
              key={genre.id}
              label={genre.name}
              variant="filled"
              size="large"
              sx={{
                backgroundColor: color,
                color: textColor,
              }}
              css={chipStyle}
              onClick={handleChipClick(genre, color)}
              onDelete={handleDelete(genre)}
            />
          );
        })}
      </div>

      <div css={bottomSheet}>
        <Button onClick={() => navigate("/getRecommendations")}>
          This is a button
        </Button>
      </div>
    </Container>
  );
}
