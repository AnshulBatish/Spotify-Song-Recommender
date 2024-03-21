import React, { useEffect, useState } from "react";
import { Button, Container, Form } from "react-bootstrap";
import { css } from "@emotion/react";
import SpotifyWebApi from "spotify-web-api-node";
import TrackSearchResult from "../components/TrackSearchResult";
import Player from "../components/Player";
import { useSelector } from "react-redux";
import { selectTracks } from "../redux/trackSlice";
import { useLocation, useNavigate } from "react-router-dom";
import { selectServerState } from "../redux/serverStateSlice";
import { Alert, Collapse, Icon, IconButton } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CustomBreadcrumbs from "../components/CustomBreadcrums";

const spotifyApi = new SpotifyWebApi({
  clientId: "9d349a0ed03d4074a19dfca7997748c8",
});

const containerStyles = css`
  display: flex;
  flex-direction: column;
  padding: 50px; /* Apply padding directly */
  margin-top: 20px;
  height: 93vh;

  .title {
    align-self: flex-start;
    font-weight: bold;
  }
`;

const trackSearchResultsStyles = css`
  display: flex;
  flex-grow: 1;
  margin: 10px;
  overflow-y: auto; /* Apply overflow-y directly */
  flex-direction: column;
  padding: 10px;
`;

const selectSong = css`
  display: flex;
  background-color: white;
  margin-top: 20px;
  border-radius: 20px;
  border: 10px solid #000000;
  box-shadow: 10px 10px 5px #024307;
`;

const bottomSheet = css`
  display: flex;
  flex-direction: row;
  justify-content: center; /* Center content horizontally */
  align-content: center; /* Center content vertically */
  background-color: black;
  width: 100vw;
  position: fixed; /* Fixed position to cover the entire screen */
  bottom: 0; /* Align to bottom of the screen */
  left: 0; /* Align to left of the screen */
`;

const buttonStyles = css`
  height: 100%;
  width: fit-content;
  justify-self: end;
  align-self: center;
  margin-left: 20px;
`;

const playingTrackStyle = css`
  position: sticky;
  bottom: 10px;
  width: 1200px;
  margin-right: 40px;
`;

export default function Dashboard() {
  const serverState = useSelector(selectServerState);
  const accessToken = serverState.accessToken;

  const navigate = useNavigate();

  console.log("-----------DASHBOARD");
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [playingTrack, setPlayingTrack] = useState();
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

  function chooseTrack(track) {
    setPlayingTrack(track);
  }

  useEffect(() => {
    // If there is no access token, return to login page
    if (!accessToken) navigate("/login");
    spotifyApi.setAccessToken(accessToken);
  }, [accessToken]);

  useEffect(() => {
    if (!search) return setSearchResults([]);
    if (!accessToken) return navigate("/login");

    let cancel = false;
    spotifyApi.searchTracks(`track:${search}`).then((res) => {
      if (cancel) return;

      setSearchResults(
        res.body.tracks.items.map((track) => {
          // Retrieve the smallest album image from array of album images
          const smallestAlbumImage = track.album.images.reduce(
            (smallest, image) => {
              if (image.height < smallest.height) return image;
              return smallest;
            },
            track.album.images[0]
          );

          return {
            artist: track.artists[0].name,
            name: track.name,
            id: track.id,
            uri: track.uri,
            albumUrl: smallestAlbumImage.url,
          };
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
      <CustomBreadcrumbs currentPage="searchTracks" />
      <Container css={containerStyles}>
        <h1 className="title">Songs</h1>
        <Form.Control
          type="search"
          placeholder="Search Songs"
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

        <div css={trackSearchResultsStyles}>
          {searchResults.map((track) => (
            <div css={selectSong} key={track.id}>
              <TrackSearchResult
                track={track}
                chooseTrack={chooseTrack}
                triggerShowAlert={triggerShowAlert}
              />
            </div>
          ))}
        </div>

        <div css={bottomSheet}>
          <div css={playingTrackStyle}>
            <Player accessToken={accessToken} trackUri={playingTrack?.uri} />
          </div>
          <IconButton
            onClick={() => navigate("/searchArtists")}
            css={buttonStyles}
          >
            <ArrowForwardIcon
              sx={{ color: "white", fontSize: "50px" }}
              titleAccess="Go to the next question"
            />
          </IconButton>
        </div>
      </Container>
    </>
  );
}
