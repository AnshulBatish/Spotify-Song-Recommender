import React, { useState } from "react";
import { css } from "@emotion/react";
import { Button, Container } from "react-bootstrap";
import { IconButton } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import EnergyOption from "../components/EnergyOption";
import BottomSheet from "../components/BottomSheet";
import CustomBreadcrumbs from "../components/CustomBreadcrums";

const data = [
  {
    emoji: "🧘🏽‍♀️",
    description: "Zen.",
    value: 0.15,
  },
  {
    emoji: "🏖️",
    description: "A stroll on the beach sounds pleasant :)",
    value: 0.25,
  },
  {
    emoji: "🏃🏾‍♂️",
    description: "Could go for a light jog",
    value: 0.45,
  },
  {
    emoji: "⛹🏽‍♀️",
    description: "1v1? That's light work.",
    value: 0.65,
  },
  {
    emoji: "💥",
    description: "Headbop until I concuss myself",
    value: 0.85,
  },
];

const containerStyles = css`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-top: 30px;
`;

const optionStyles = css`
  display: flex;
  flex-wrap: wrap;
  column-gap: 20px;
  row-gap: 40px;
  width: 100vw;
  height: 60vh;
  justify-content: center;
  align-items: center;
`;

const titleStyles = css`
  font-weight: bold;
  margin-top: 100px;
  background-color: white;
  border-radius: 20px;
  padding: 20px;
  border: 10px solid #000000;
`;

const bottomSheet = css`
  display: flex;
  flex-direction: row;
  justify-content: center; /* Center content horizontally */
  align-items: center; /* Center content vertically */
  background-color: black;
  width: 100vw;
  height: 80px;
  column-gap: 150px;

  position: fixed; /* Fixed position to cover the entire screen */
  bottom: 0; /* Align to bottom of the screen */
  left: 0; /* Align to left of the screen */
`;

export default function Energy() {
  console.log("-----------ENERGY");
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState(null);

  const handleOptionClick = (value) => {
    setSelectedOption(value);
    console.log("Selected Option:", value);
  };

  return (
    <>
      <CustomBreadcrumbs currentPage={"energy"} />
      <Container css={containerStyles}>
        <div>
          <h1 css={titleStyles}>How Much Energy Do You Wish To Exert?</h1>
        </div>
        <div css={optionStyles}>
          {data.map((item) => (
            <EnergyOption
              key={item.value}
              emoji={item.emoji}
              optionName={item.description}
              optionValue={item.value}
              isSelected={selectedOption === item.value}
              onClick={handleOptionClick}
            />
          ))}
        </div>
        <BottomSheet
          prevLocation={"/danceability"}
          nextLocation={"/getRecommendations"}
        />
      </Container>
    </>
  );
}
