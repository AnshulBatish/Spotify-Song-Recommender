import React, { useEffect, useState } from "react";
import { css } from "@emotion/react";
import { Alert, Breadcrumbs, Collapse, IconButton, Link } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const bottomSheet = css`
  display: flex;
  flex-direction: row;
  justify-content: center; /* Center content horizontally */
  align-items: center; /* Center content vertically */
  background-color: black;
  width: 100vw;
  height: 60px;
  padding-top: 10px;
  column-gap: 150px;

  position: fixed; /* Fixed position to cover the entire screen */
  bottom: 0; /* Align to bottom of the screen */
  left: 0; /* Align to left of the screen */
`;

export default function BottomSheet({ prevLocation, nextLocation }) {
  const navigate = useNavigate();

  return (
    <div css={bottomSheet}>
      <IconButton onClick={() => navigate(prevLocation)}>
        <ArrowBackIcon
          sx={{ color: "white", fontSize: "50px" }}
          titleAccess="Go to the previous question"
        />
      </IconButton>
      <IconButton onClick={() => navigate(nextLocation)}>
        <ArrowForwardIcon
          sx={{ color: "white", fontSize: "50px" }}
          titleAccess="Go to the next question"
        />
      </IconButton>
    </div>
  );
}
