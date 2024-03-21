import React, { useEffect, useState } from "react";
import { Button, Container, Form } from "react-bootstrap";
import { css } from "@emotion/react";
import { Alert, Breadcrumbs, Collapse, IconButton, Link } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useDispatch, useSelector } from "react-redux";
import { selectServerState } from "../redux/serverStateSlice";
import {
  decrementSeedCount,
  incrementSeedCount,
  selectSeed,
} from "../redux/seedSlice";
import {
  addGenre,
  removeGenre,
  selectContainsGenre,
} from "../redux/genreSlice";
import genresData from "../assets/genres.json"; // Import JSON data
import GenreResults from "../components/GenreResults";
import CustomBreadcrumbs from "../components/CustomBreadcrums";
import BottomSheet from "../components/BottomSheet";

const containerStyles = css`
  display: flex;
  flex-direction: column;
  padding: 50px;
  margin-bottom: 100px;
  margin-top: 20px;

  .title {
    font-weight: bold;
  }
`;

const searchStyle = css`
  position: absolute;
  position: sticky;
  top: 60px;
  padding-top: 10px;
  width: 1200px;
  z-index: 1; /* Ensure search bar stays above the content */
  background-color: #1db954;
  margin-bottom: 20px;
`;

const genreSearchResultsStyles = css`
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  justify-content: center;
  margin-top: 20px;
`;

const bottomSheet = css`
  display: flex;
  flex-direction: row;
  justify-content: center; /* Center content horizontally */
  align-items: center; /* Center content vertically */
  background-color: black;
  width: 100vw;
  height: 80px;
  column-gap: 150px;

  position: fixed; /* Fixed position to cover the entire screen */
  bottom: 0; /* Align to bottom of the screen */
  left: 0; /* Align to left of the screen */
`;

export default function GenresCopy() {
  const navigate = useNavigate();

  console.log("-----------GENRES");
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showAlert, setShowAlert] = useState(false);

  // Function to hide the alert after a certain duration
  const hideAlertAfterDelay = () => {
    setTimeout(() => {
      setShowAlert(false); // Hide the alert after the specified duration
    }, 5000); // Adjust the duration (in milliseconds) as needed
  };

  // Function to trigger the showAlert in the parent component
  const triggerShowAlert = () => {
    setShowAlert(true); // Set showAlert to true in the parent component
    hideAlertAfterDelay(); // Schedule the alert to disappear after a set time
  };

  useEffect(() => {
    // Load genres data from JSON file on component mount
    setSearchResults(genresData);

    setSearchResults(
      genresData.genres.map((genre, index) => {
        return {
          id: index,
          name: genre,
        };
      })
    );
  }, []);

  const filteredGenres =
    searchResults.length > 0
      ? searchResults.filter((genre) =>
          genre.name.toLowerCase().includes(search.toLowerCase())
        )
      : [];

  function handleClick(event) {
    event.preventDefault();
    console.info("You clicked a breadcrumb.");
  }

  return (
    <>
      <CustomBreadcrumbs currentPage="searchGenres" />
      <Container css={containerStyles}>
        <div css={searchStyle}>
          <h1 className="title">Genres</h1>
          <Form.Control
            type="search"
            placeholder="Search Genres"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ border: "3px solid", padding: "10px" }}
          />
          <Collapse in={showAlert} timeout="auto" unmountOnExit>
            <Alert severity="warning">
              You've reached the maximum number of selections! You can add 5
              tracks, artists, and genres combined.
            </Alert>
          </Collapse>
        </div>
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
            const textColor =
              colorID === 1 || colorID === 2 ? "white" : "black";
            // Render the Chip component with the selected color
            return (
              <GenreResults
                key={genre.id}
                genre={genre}
                color={color}
                textColor={textColor}
                triggerShowAlert={triggerShowAlert}
              />
            );
          })}
        </div>

        <BottomSheet
          prevLocation={"/searchArtists"}
          nextLocation={"/danceability"}
        />
      </Container>
    </>
  );
}
