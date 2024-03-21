import React, { useState } from "react";
import { Button } from "react-bootstrap";
import { css } from "@emotion/react";
import { Divider } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setEnergy } from "../redux/energySlice";

const buttonStyles = (clicked) => css`
  padding-inline: 10px;
  width: 250px;
  height: 300px;
  border: 3px solid black;
  background-color: ${clicked ? "#ffc800" : ""};
  color: ${clicked ? "black" : "white"};

  :hover {
    background-color: #ffc800;
    color: black;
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

export default function EnergyOption({ emoji, optionName, optionValue, isSelected, onClick }) {
  const dispatch = useDispatch();

  const handleClick = (score) => {
    onClick(optionValue);
    dispatch(setEnergy(score));
    console.log("Energy:", score);
  };

  // const danceability = useSelector(selectDanceability);
  // console.log("Danceability:", danceability);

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
