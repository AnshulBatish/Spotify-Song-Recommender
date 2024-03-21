import { css } from "@emotion/react";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  decrementSeedCount,
  incrementSeedCount,
  selectSeed,
} from "../redux/seedSlice";
import { selectContainsGenre } from "../redux/genreSlice";
import { Chip } from "@mui/material";
import {
    addGenre,
    removeGenre,
  } from "../redux/genreSlice";

const chipStyle = css`
  height: 100px;
  font-size: 30px;
  width: fit-content;
  border: "5px solid black";
  box-shadow: 10px 10px 5px #000000;
  font-weight: bold;
  transition: transform 0.2s;

  :hover {
    transform: scale(1.1);
    background-color: white;
    color: #000000;
  }
`;

export default function GenreResults({ genre, color, textColor, triggerShowAlert}) {
  const dispatch = useDispatch();

  const containsGenre = useSelector((state) =>
    selectContainsGenre(state.genres, genre.name)
  );
//   console.log("Contains Genre:", containsGenre);

  const [checkedState, setCheckedState] = useState(containsGenre);
  const seedCount = useSelector(selectSeed);

  useEffect(() => {
    setCheckedState(containsGenre);
  }, [containsGenre]);

  const handleChipClick = () => {
    dispatch(incrementSeedCount());
    if (seedCount < 5) {
      // Perform actions when chip is clicked
      dispatch(addGenre(genre.name));
    } else {
      // alert(
      //   "You've reached the maximum number of selections! You can add 5 tracks, artists, and genres combined."
      // );
      triggerShowAlert();
    }
  };

  const handleDelete = () => {
    console.info("You clicked the delete icon.");
    // Perform actions when chip is deleted
    dispatch(removeGenre(genre.name));
    dispatch(decrementSeedCount());
    setCheckedState(false);
  };

  return (
    <Chip
      label={genre.name}
      variant="filled"
      size="large"
      sx={{
        backgroundColor: checkedState ? '#fff' : color, // Set green if containsGenre is true, otherwise use color
        color: checkedState ? 'green' : textColor,
        border: checkedState ? "10px dashed green" : "none",
      }}
      css={chipStyle}
      onClick={handleChipClick} 
      onDelete={handleDelete}
    />
  );
}
