import React from "react";
import { Button, Container } from "react-bootstrap";
import { css } from "@emotion/react";
import { useNavigate } from "react-router-dom";

const containerStyles = css`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 30px;
  margin-top: -30px;
  row-gap: 50px;
  height: 104vh;

  .title {
    font-weight: bold;
    margin-top: 80px;
  }
`;

const instructionsStyles = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 50px;
  background-color: white;
  border: 10px solid #000;
  border-radius: 20px;

  h2 {
    align-self: flex-start;
    margin-left: 70px;
    text-decoration: underline solid;
  }

  ul {
    font-weight: 600;
  }
`;

const getButtonStyle = css`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 20px;

  button {
    font-weight: bold;
    cursor: pointer;
    padding: 30px;
    font-size: 30px;
    font-weight: bold;
    box-shadow: 10px 10px 0.4em #fff, -1.4em -0.3em 0.4em black;
    color: white;
    background-color: #21d4fd;
    border: 2px solid #000000;
    background-image: linear-gradient(19deg, #21d4fd 0%, #b721ff 100%);
  }

  transition: transform 0.5s ease; /* Add transition for smooth effect */
  button:hover {
    background-image: linear-gradient(
      -45deg,
      #21d4fd 0%,
      #b721ff 100%
    ); /* Change gradient angle on hover */

    box-shadow: 14px -15px 0.4em #fff, -1.4em 0.4em 0.4em black;
  }
`;

export default function Instructions() {
  const navigate = useNavigate();
  return (
    <Container css={containerStyles}>
      <h1 className="title">Welcome To Spotify Recommender!</h1>
      <Container css={instructionsStyles}>
        <h2>Instructions:</h2>
        <ul>
          <li>You will first log in to your Spotify account.</li>
          <li>
            Provide up to 5 seed values may be provided in any combination of
            Artists, Tracks and Genres.
          </li>
          <li>
            From the artists, tracks, and genres you select, you will be
            provided a list of tracks that we believe you'd fancy a listen.
          </li>
          <li>You can listen to the track by clicking on the track details.</li>
          <li>
            If you enjoy what you hear, you can click the ❤️ icon next to the
            album image in the player at the bottom of your screen.{" "}
          </li>
          <li>
            Hearting the song will add it to your favorites on your Spotify
            account so you can listen to it whenever you please!
          </li>
          <li>
            If there are any issues encountered with the API, you will be
            navigated to back to this page. This will result in filling logging
            in and filling out the details again.
          </li>
        </ul>
      </Container>
      <div css={getButtonStyle}>
        <Button
          title="Get Results"
          onClick={() => {
            navigate("/login");
          }}
        >
          Begin The Journey
        </Button>
      </div>
    </Container>
  );
}
