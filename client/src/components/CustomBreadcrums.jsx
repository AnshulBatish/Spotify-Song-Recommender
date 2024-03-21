import React from "react";
import { Breadcrumbs, Link } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { css } from "@emotion/react";
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const topSheet = css`
  display: flex;
  flex-direction: row;
  justify-content: center; /* Center content horizontally */
  align-items: center; /* Center content vertically */
  background-color: #7bde8d;
  width: 100vw;
  height: 60px;
  column-gap: 150px;
  margin-bottom: 10px;
  z-index: 1;
  border-bottom: 2px solid #000000;

  position: fixed; /* Fixed position to cover the entire screen */
  top: 0; /* Align to top of the screen */
  left: 0; /* Align to left of the screen */
`;

const CustomBreadcrumbs = ({ currentPage }) => {
  const navigate = useNavigate();
  const textColor = "#f0fff4";
  const textWeight = "bold";

  return (
    <div role="presentation" css={topSheet}>
      <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} aria-label="breadcrumb">
        <Link
          underline="hover"
          fontWeight={currentPage === "searchTracks" ? textWeight : ""}
          color={currentPage === "searchTracks" ? textColor : "black"}
          href="/searchTracks"
          onClick={() => navigate("/searchTracks")}
        >
          Search Tracks
        </Link>
        <Link
          underline="hover"
          fontWeight={currentPage === "searchArtists" ? textWeight : ""}
          color={currentPage === "searchArtists" ? textColor : "black"}
          href="/searchArtists"
          onClick={() => navigate("/searchArtists")}
        >
          Search Artists
        </Link>
        <Link
          underline="hover"
          fontWeight={currentPage === "searchGenres" ? textWeight : ""}
          color={currentPage === "searchGenres" ? textColor : "black"}
          href="/searchGenres"
          onClick={() => navigate("/searchGenres")}
        >
          Search Genres
        </Link>
        <Link
          underline="hover"
          fontWeight={currentPage === "danceability" ? textWeight : ""}
          color={currentPage === "danceability" ? textColor : "black"}
          href="/danceability"
          onClick={() => navigate("/danceability")}
        >
          Danceability
        </Link>
        <Link
          underline="hover"
          fontWeight={currentPage === "energy" ? textWeight : ""}
          color={currentPage === "energy" ? textColor : "black"}
          href="/energy"
          onClick={() => navigate("/energy")}
        >
          Energy
        </Link>
        <Link
          underline="hover"
          fontWeight={currentPage === "getRecommendations" ? textWeight : ""}
          color={currentPage === "getRecommendations" ? textColor : "black"}
          href="/getRecommendations"
          onClick={() => navigate("/getRecommendations")}
        >
          Recommendations
        </Link>
      </Breadcrumbs>
    </div>
  );
};

export default CustomBreadcrumbs;
