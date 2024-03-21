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
import { Alert, Icon, IconButton } from "@mui/material";
import LoadingButton from "@mui/lab/LoadingButton";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { selectArtists } from "../redux/artistSlice";
import { selectGenres } from "../redux/genreSlice";
import { selectDanceability } from "../redux/danceabilitySlice";
import { selectEnergy } from "../redux/energySlice";
import SaveIcon from "@mui/icons-material/Save";
import CustomBreadcrumbs from "../components/CustomBreadcrums";

const spotifyApi = new SpotifyWebApi({
  clientId: "9d349a0ed03d4074a19dfca7997748c8",
});

const containerStyles = css`
  display: flex;
  flex-direction: column;
  padding: 50px; /* Apply padding directly */
  height: 94vh;
  padding-bottom: 60px;
  margin-top: 20px;

  .title {
    font-weight: bold;
    text-decoration: underline;
  }
`;

const getRecsButtonStyle = css`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-left: 20px;
  height: 100vh;

  button {
    font-weight: bold;
    cursor: pointer;
    padding: 40px;
    font-size: 30px;
    box-shadow: 10px 10px 0.4em #fff, -1.4em -0.3em 0.4em black;
    color: black;
    background-color: #fa8bff;
    background-image: linear-gradient(
      45deg,
      #fa8bff 0%,
      #2bd2ff 52%,
      #2bff88 90%
    );
  }

  transition: transform 0.5s ease; /* Add transition for smooth effect */
  button:hover {
    background-image: linear-gradient(
      -45deg,
      #fa8bff 0%,
      #d6d6d6 20%,
      #2bd2ff 52%,
      #2bff88 90%
    ); /* Change gradient angle on hover */

    box-shadow: -10px 10px 0.4em #fff, 1.4em -0.3em 0.4em black;
  }
`;

const loadingStyle = css`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-left: 20px;
  height: 100vh;

  button {
    font-size: 50px;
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
  padding-bottom: 30px;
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

export default function Recommendations() {
  const serverState = useSelector(selectServerState);
  const accessToken = serverState.accessToken;

  const artists = useSelector(selectArtists).artists;
  const tracks = useSelector(selectTracks).tracks;
  const genres = useSelector(selectGenres).genres;
  const danceability = useSelector(selectDanceability);
  const energy = useSelector(selectEnergy);

  const seedArtists = artists.join(",");
  const seedTracks = tracks.join(",");
  const seedGenres = genres.join(",");

  // console.log("Seed artists: ", seedArtists);
  // console.log("Seed tracks: ", seedTracks);
  // console.log("Seed genres: ", seedGenres);
  // console.log("Seed danceability: ", danceability);
  // console.log("Seed energy: ", energy);

  const navigate = useNavigate();

  console.log("-----------RECOMMENDATIONS");
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [recommendationResults, setRecommendationResults] = useState([]);
  const [playingTrack, setPlayingTrack] = useState();
  const [isLoading, setIsLoading] = useState(false); // State to manage loading

  console.log("search: ", search);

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

    setIsLoading(true); // Set loading to true when search starts

    spotifyApi
      .getRecommendations({
        seed_artists: `${seedArtists}`,
        seed_genres: `${seedGenres}`,
        seed_tracks: `${seedTracks}`,
        target_danceability: danceability,
        min_energy: energy,
        market: "US",
      })
      .then((res) => {
        // console.log("Recommendations", res.body);

        setRecommendationResults(
          res.body.tracks.map((track) => {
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

        // Simulate loading for 3 seconds
        setTimeout(() => {
          setIsLoading(false); // Set loading to false after 3 seconds
        }, 3000);
      })
      .catch((err) => {
        console.log("Error:", err);
      });
  }, [seedArtists, seedGenres, seedTracks, accessToken, search]);

  return (
    <>
      <CustomBreadcrumbs currentPage={"getRecommendations"}/>
      <Container css={containerStyles}>
        {!seedTracks &&
          !seedArtists &&
          !seedGenres &&
          !danceability &&
          !energy && (
            <Alert severity="error">
              No seeds have been set. Therefore, no recommendations can be made.
            </Alert>
          )}
        <h1 className="title">Recommendations:</h1>

        {!search ? (
          <div css={getRecsButtonStyle}>
            <Button
              title="Get Results"
              onClick={() => {
                setSearch("a");
              }}
            >
              {" "}
              Get Your Recommendations{" "}
            </Button>
          </div>
        ) : isLoading ? ( // Show loading icon if isLoading is true
          <div css={loadingStyle}>
            <LoadingButton
              loading
              loadingPosition="start"
              startIcon={<SaveIcon />}
            >
              Getting Recommendations . . .
            </LoadingButton>
          </div>
        ) : (
          <div css={trackSearchResultsStyles}>
            {recommendationResults.map((track) => (
              <div css={selectSong} key={track.id}>
                <TrackSearchResult track={track} chooseTrack={chooseTrack} />
              </div>
            ))}
          </div>
        )}

        <div css={bottomSheet}>
          <IconButton onClick={() => navigate("/energy")} css={buttonStyles}>
            <ArrowBackIcon sx={{ color: "white", fontSize: "50px" }} />
          </IconButton>
          <div css={playingTrackStyle}>
            <Player accessToken={accessToken} trackUri={playingTrack?.uri} />
          </div>
        </div>
      </Container>
    </>
  );
}
