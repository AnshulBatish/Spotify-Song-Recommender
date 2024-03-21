import React, { useEffect, useState } from "react";
import { Container, Form } from "react-bootstrap";
import { css } from "@emotion/react";
import SpotifyWebApi from "spotify-web-api-node";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import ArtistSearchResult from "../components/ArtistSearchResult";
import { selectArtists } from "../redux/artistSlice";
import { selectServerState } from "../redux/serverStateSlice";
import { Alert, Collapse } from "@mui/material";
import BottomSheet from "../components/BottomSheet";
import CustomBreadcrumbs from "../components/CustomBreadcrums";

const spotifyApi = new SpotifyWebApi({
  clientId: "9d349a0ed03d4074a19dfca7997748c8",
});

const containerStyles = css`
  display: flex;
  flex-direction: column;
  padding: 50px; /* Apply padding directly */
  margin-bottom: 100px;

  .title {
    align-self: flex-start;
    font-weight: bold;
  }
`;

const searchStyle = (search) => css`
  position: ${search ? "sticky" : "absolute"};
  top: 60px;
  padding-top: 10px;
  width: 1200px;
  z-index: 1; /* Ensure search bar stays above the content */
  background-color: ${search ? "#1db954" : "transparent"};
  margin-bottom: 20px;
`;

const trackSearchResultsStyles = css`
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(200px, 4fr)
  ); /* Adjust the minimum and maximum width of each column as needed */
  grid-auto-rows: 300px;
  gap: 40px 50px;
`;

const selectSong = css`
  position: relative; /* Add position: relative */
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #7300d8;
  border: 5px solid #fff;
  margin-top: 20px;
  border-radius: 20px;
  box-shadow: 10px 10px 5px #000000;
  padding: 10px 10px;
  width: 230px;
  transition: transform 0.2s; /* Animation */

  :hover {
    transform: scale(
      1.1
    ); /* (150% zoom - Note: if the zoom is too large, it will go outside of the viewport) */
  }
`;

export default function Artist() {
  const navigate = useNavigate();
  const serverState = useSelector(selectServerState);
  const accessToken = serverState.accessToken; // Access

  console.log("-----------ARTIST");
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
    // If there is no access token, return to login page
    if (!accessToken) navigate("/login");
    spotifyApi.setAccessToken(accessToken);
  }, [accessToken]);

  useEffect(() => {
    if (!search) return setSearchResults([]);
    if (!accessToken) navigate("/login");

    let cancel = false;
    spotifyApi.search(`artist:${search}`, ["artist"]).then((res) => {
      if (cancel) return;
      console.log(`Search artists by ${search}`, res.body);

      setSearchResults(
        res.body.artists.items.map((artist) => {
          // Check if artist.images is defined and not empty
          if (artist.images && artist.images.length > 0) {
            // Retrieve the smallest album image from array of album images
            const smallestArtistImage = artist.images.reduce(
              (smallest, image) => {
                if (image.height < smallest.height) return image;
                return smallest;
              },
              artist.images[0]
            );

            return {
              name: artist.name,
              id: artist.id,
              image: smallestArtistImage.url,
            };
          } else {
            // If artist.images is undefined or empty, set image to null
            return {
              name: artist.name,
              id: artist.id,
              image:
                "https://robohash.org/5f7688e65d51c83fe03690195a7f91a2?set=set4&bgset=&size=400x400",
            };
          }
        })
      );
    });

    // If a new search term is entered within the time period, clear the search results
    return () => {
      cancel = true;
    };
  }, [search, accessToken]);

  return (
    <>
      <CustomBreadcrumbs currentPage="searchArtists" />
      <Container css={containerStyles}>
        <div css={searchStyle(search)}>
          <h1 className="title">Artists</h1>
          <Form.Control
            type="search"
            placeholder="Search Artists"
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

        <div css={trackSearchResultsStyles}>
          {searchResults.map((artist) => (
            <div css={selectSong} key={artist.id}>
              <ArtistSearchResult
                artist={artist}
                triggerShowAlert={triggerShowAlert}
              />
            </div>
          ))}
        </div>

        <BottomSheet
          prevLocation={"/searchTracks"}
          nextLocation={"/searchGenres"}
        />
      </Container>
    </>
  );
}
