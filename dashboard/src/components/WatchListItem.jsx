import { Box, Typography } from "@mui/material";
import DropDown from "@mui/icons-material/KeyboardArrowDownOutlined";
import DropUpIcon from "@mui/icons-material/ExpandLess";
import { useState } from "react";
import WatchListActions from "./WatchListActions";

export default function WatchListItem({ stock }) {
  const [showActions, setShowActions] = useState(false);
  return (
    <Box
      key={stock.name}
      direction="row"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
      sx={{
        position: "relative",
        py: 1,
        px: 1,
        pr: 3,
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #f1f1f1",
        display: "grid",
        gridTemplateColumns: "1fr 70px 24px 65px",
        alignItems: "center",
        "&:hover": { backgroundColor: "#f9f9f9" },
        cursor: "all-scroll",
      }}
    >
      <Typography
        sx={{ color: stock.isDown ? "#DF514C" : "#4caf50", cursor: "pointer" }}
      >
        {stock.name}
      </Typography>

      <Typography
        sx={{
          color: "#424242",
          opacity: 0.7,
          textAlign: "right",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {stock.percent}
      </Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: stock.isDown ? "#DF514C" : "#4caf50",
        }}
      >
        {stock.isDown ? (
          <DropDown sx={{ fontSize: "1.5rem" }} />
        ) : (
          <DropUpIcon sx={{ fontSize: "1.5rem" }} />
        )}
      </Box>

      <Typography
        sx={{
          color: stock.isDown ? "#DF514C" : "#4caf50",
          display: "flex",
          alignItems: "center",
          gap: 0.5,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {stock.price}
      </Typography>

      {showActions && <WatchListActions uid={stock.name} price={stock.price} />}
    </Box>
  );
}
