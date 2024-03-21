import React, { useState } from "react";
import { css } from "@emotion/react";
import { Button, Container } from "react-bootstrap";
import DanceOption from "../components/DanceOption";
import { IconButton } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import CustomBreadcrumbs from "../components/CustomBreadcrums";
import BottomSheet from "../components/BottomSheet";

const data = [
  {
    emoji: "🧬",
    description: "Missing the gene for dancing.",
    value: 0,
  },
  {
    emoji: "😰",
    description: 'If forced, then can technically "dance."',
    value: 0.25,
  },
  {
    emoji: "🤷🏾‍♂️",
    description: "Not worried by it, but not a preference.",
    value: 0.5,
  },
  {
    emoji: "🪩",
    description: "If I get pushed in a circle, I'm having my moment.",
    value: 0.75,
  },
  {
    emoji: "💃🏽",
    description: '"Dance Till You\'re Dead" - Socrates Probably',
    value: 1,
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

export default function Danceability() {
  console.log("-----------DANCEABILITY");
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState(null);

  const handleOptionClick = (value) => {
    setSelectedOption(value);
    console.log("Selected Option:", value);
  };

  return (
    <Container css={containerStyles}>
      <CustomBreadcrumbs currentPage="danceability" />
      <div>
        <h1 css={titleStyles}>How Much Do You Enjoy Dancing?</h1>
      </div>
      <div css={optionStyles}>
        {data.map((item) => (
          <DanceOption
            key={item.value}
            emoji={item.emoji}
            optionName={item.description}
            optionValue={item.value}
            isSelected={selectedOption === item.value}
            onClick={handleOptionClick}
          />
        ))}
      </div>
      <BottomSheet prevLocation={"/searchGenres"} nextLocation={"/energy"}/>
    </Container>
  );
}
