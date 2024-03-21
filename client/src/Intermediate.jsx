import React from "react";
import SpotifyWebApi from "spotify-web-api-node";
import useAuth from "./useAuth";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectServerState, setAccessToken } from "./redux/serverStateSlice";

export default function Intermediate() {
  console.log("-----------INTERMEDIATE");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const serverState = useSelector(selectServerState);
  const code = serverState.code;
  //   console.log("CODE INTER: ", code);

  const accessToken = useAuth(code);

  const spotifyApi = new SpotifyWebApi({
    clientId: "9d349a0ed03d4074a19dfca7997748c8",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (code && accessToken) {
          // Set access token if available
          spotifyApi.setAccessToken(accessToken);

          dispatch(setAccessToken(accessToken));

          // Navigate to the searchTracks page
          navigate("/searchTracks");
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        // Handle error
        navigate("/login");
      }
    };

    fetchData();
  }, [code, accessToken]);

  return null; // No need to render any additional JSX
}
