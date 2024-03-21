import React, { useEffect, useState } from "react";
import { css } from "@emotion/react";
import { Checkbox } from "@mui/material";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { pink } from '@mui/material/colors';
import { addArtist, removeArtist, selectContainsArtist } from "../redux/artistSlice";
import { decrementSeedCount, incrementSeedCount, selectSeed } from "../redux/seedSlice";

const containerStyles = css`
  align-self: center;
  text-align: center;
  color: white;

  .artistName {
    margin-top: 20px;
    max-width: 200px; /* Set the maximum width for the artist name */
    overflow: hidden; /* Hide overflow */
    display: -webkit-box; /* Use vendor prefix for better browser support */
    -webkit-line-clamp: 2; /* Limit the number of lines to 2 */
    -webkit-box-orient: vertical; /* Set vertical direction */
    word-wrap: break-word; /* Allow word wrapping */
    text-overflow: ellipsis; /* Display ellipsis for overflow */
  }
`;

const trackStyles = css`
  img {
    width: 130px;
    height: 130px;
    border-radius: 50%;
  }
`;

const checkBox = css`
  position: absolute; /* Position the checkbox absolutely */
  top: 10px; /* Adjust the top position as needed */
  left: 10px; /* Adjust the left position as needed */
  color: white;
`;

export default function ArtistSearchResult({ artist, triggerShowAlert }) {
  const dispatch = useDispatch();

  const containsArtist = useSelector(state => selectContainsArtist(state.artists.artists, artist.id));

  const [checkedState, setCheckedState] = useState(containsArtist);
  const seedCount = useSelector(selectSeed);

  useEffect(() => {
    setCheckedState(containsArtist);
  }, [containsArtist]);

  const handleCheckboxChange = () => {
    if (!checkedState) {
      dispatch(incrementSeedCount());
      if (seedCount < 5) {
        dispatch(addArtist(artist.id));
        setCheckedState(true);
      } else {
        // alert(
        //   "You've reached the maximum number of selections! You can add 5 tracks, artists, and genres combined."
        // );
        triggerShowAlert();
      }
    } else {
      dispatch(removeArtist(artist.id));
      dispatch(decrementSeedCount());
      setCheckedState(false);
    }
  };

  return (
    <div css={containerStyles}>
      <Checkbox
        checked={checkedState}
        size="large"
        onChange={handleCheckboxChange}
        css={checkBox}
        sx={{
          color: pink[800],
          '&.Mui-checked': {
            color: pink[600],
          },
        }}
      />
      <div css={trackStyles}>
        <img src={artist.image} alt={artist.name} />
        <h3 className="artistName">{artist.name}</h3>
      </div>
    </div>
  );
}
