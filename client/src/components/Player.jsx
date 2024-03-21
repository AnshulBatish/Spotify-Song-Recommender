import React, { useEffect, useState } from "react";
import SpotifyPlayer from "react-spotify-web-playback";
export default function Player({ accessToken, trackUri }) {
  const [play, setPlay] = useState(false);

  useEffect(() => setPlay(true), [trackUri]);
  if (!accessToken) return null;

  return (
    <SpotifyPlayer
      token={accessToken}
      showSaveIcon
      callback={(state) => {
        if (!state.isPlaying) setPlay(false);
      }}
      play={play}
      styles={{height: '110px', loaderColor: 'red', bgColor: 'black', trackNameColor: 'white', trackArtistColor: 'white', color: 'white', loaderBackgroundColor: 'white', sliderTrackColor: "white", sliderColor: "limegreen", sliderHandleColor: "white"}}
      uris={trackUri ? [trackUri] : []}
    />
  );
}
