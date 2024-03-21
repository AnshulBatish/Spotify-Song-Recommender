// Login.jsx
import React from "react";
import { Container } from "react-bootstrap";
import { css } from "@emotion/react";

const CLIENT_ID = "73e7c5a13f6e4c1cafa5eaf69b59e420";
const REDIRECT_URI = "http://localhost:5173";
const SCOPE =
  "streaming%20user-read-email%20user-read-private%20user-library-read%20user-library-modify%20user-read-playback-state%20user-modify-playback-state";
const RESPONSE_TYPE = "code";

const AUTH_URL = `https://accounts.spotify.com/authorize?client_id=${CLIENT_ID}&response_type=${RESPONSE_TYPE}&redirect_uri=${REDIRECT_URI}&scope=${SCOPE}`;

const containerStyles = css`
  display: flex;
  justify-content: center; /* Center horizontally */
  align-items: center; /* Center vertically */
  height: 100vh; /* Make container full height of the viewport */
`;

const LoginButton = () => {
  console.log("-----------LOGIN");
  return (
    <Container css={containerStyles}>
      <a className="btn btn-success btn-lg" href={AUTH_URL}>
        Login With Spotify
      </a>
    </Container>
  );
};

export default LoginButton;
