import React, { useState } from "react";
import { Button } from "react-bootstrap";
import { css } from "@emotion/react";
import { Divider } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { selectDanceability, setDanceability } from "../redux/danceabilitySlice";

const buttonStyles = (clicked) => css`
  padding-inline: 10px;
  width: 250px;
  height: 300px;
  border: 3px solid black;
  background-color: ${clicked ? "#fb00ff" : "#fff"};
  color: ${clicked ? "black" : "black"};

  :hover {
    background-color: #fb00ff;
    color: ${clicked? "black" : "white"};
  }

  h3 {
    font-family: "Gill Sans", "Gill Sans MT", Calibri, "Trebuchet MS",
      sans-serif;
    margin-top: 30px;
  }

  h1 {
    position: relative;
    top: -10px;
  }
`;

export default function DanceOption({ emoji, optionName, optionValue, isSelected, onClick }) {
  const dispatch = useDispatch();

  const handleClick = (score) => {
    onClick(optionValue);
    dispatch(setDanceability(score));
    console.log("Score:", score);
  };

  return (
    <Button onClick={() => handleClick(optionValue)} css={buttonStyles(isSelected)}>
      <h1>{emoji}</h1>
      <Divider
        variant="fullWidth"
        sx={{ borderWidth: "2px", backgroundColor: "#000000" }}
      />
      <h3>{optionName}</h3>
    </Button>
  );
}
