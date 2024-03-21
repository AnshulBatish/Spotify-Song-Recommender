import { css } from "@emotion/react";
import { Checkbox, FormControlLabel, FormGroup } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addTrack,
  removeTrack,
  selectContainsTrack,
} from "../redux/trackSlice";
import {
  decrementSeedCount,
  incrementSeedCount,
  selectSeed,
} from "../redux/seedSlice";

const containerStyles = css`
  display: flex;
  align-items: center;
  padding: 15px 5px;
`;

const trackStyles = css`
  display: flex;
  align-items: center;
  cursor: pointer;

  img {
    width: 70px;
    height: 70px;
    border-radius: 5px;
  }

  .trackInformation {
    margin-left: 15px;
    font-size: large;
  }

  transition: transform 0.2s; /* Animation */
  :hover {
    transform: scale(
      1.07
    ); /* (150% zoom - Note: if the zoom is too large, it will go outside of the viewport) */
  }
`;

export default function TrackSearchResult({
  track,
  chooseTrack,
  triggerShowAlert,
}) {
  const dispatch = useDispatch();

  const containsTrack = useSelector((state) =>
    selectContainsTrack(state.tracks.tracks, track.id)
  );

  function handlePlay() {
    chooseTrack(track);
  }

  const [checkedState, setCheckedState] = useState(containsTrack);
  const seedCount = useSelector(selectSeed);

  useEffect(() => {
    setCheckedState(containsTrack);
  }, [containsTrack]);

  const handleCheckboxChange = () => {
    if (!checkedState) {
      dispatch(incrementSeedCount());
      if (seedCount < 5) {
        dispatch(addTrack(track.id));
        setCheckedState(true);
      } else {
        // alert(
        //   "You've reached the maximum number of selections! You can add 5 tracks, artists, and genres combined."
        // );
        triggerShowAlert();
      }
    } else {
      dispatch(removeTrack(track.id));
      dispatch(decrementSeedCount());
      setCheckedState(false);
    }
  };

  return (
    <div css={containerStyles}>
      <Checkbox
        className="checkbox"
        checked={checkedState}
        onChange={handleCheckboxChange}
        style={{ marginInlineEnd: "20px", marginInlineStart: "20px" }}
      />
      <div css={trackStyles} onClick={handlePlay}>
        <img src={track.albumUrl} alt={track.name} />
        <div className="trackInformation">
          <h3>{track.name}</h3>
          <p>{track.artist}</p>
        </div>
      </div>
    </div>
  );
}
