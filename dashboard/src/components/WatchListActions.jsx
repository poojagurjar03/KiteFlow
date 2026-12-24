import { Button, Stack, Tooltip } from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import DeleteIcon from "@mui/icons-material/Delete";
import MarketDepthIcon from "@mui/icons-material/FormatAlignCenter";
import MoreIcon from "@mui/icons-material/MoreHoriz";
import { GeneralContextObj } from "./GeneralContext";
import { useContext } from "react";

const btnStyle = {
  minWidth: "42px",
  height: "34px",
  px: 1.5,
  py: 0.5,
  fontSize: "0.85rem",
  fontWeight: 600,
  lineHeight: 1,
};

export default function WatchListActions({ uid, price }) {
  const generalContext = useContext(GeneralContextObj);

  const handleBuyClick = () => {
    generalContext.openBuyWindow(uid, "BUY", price);
  };

  const handleSellClick = () => {
    generalContext.openBuyWindow(uid, "SELL", price);
  };

  return (
    <Stack
      direction="row"
      spacing={0.5}
      sx={{
        alignItems: "center",
        position: "absolute",
        right: 8,
        backgroundColor: "#f9f9f9",
        pl: 2,
      }}
    >
      <Tooltip arrow title="Buy (B)">
        <Button
          variant="contained"
          disableElevation
          onClick={handleBuyClick}
          sx={{
            ...btnStyle,
            backgroundColor: "#4184f3",
            "&:hover": {
              opacity: 0.6,
            },
          }}
        >
          B
        </Button>
      </Tooltip>

      <Tooltip arrow title="Sell (S)">
        <Button
          variant="contained"
          disableElevation
          onClick={handleSellClick}
          sx={{
            ...btnStyle,
            backgroundColor: "#DF514C",
            "&:hover": {
              opacity: 0.6,
            },
          }}
        >
          S
        </Button>
      </Tooltip>

      <Tooltip arrow title="Market Depth (D)">
        <Button
          variant="outlined"
          sx={{
            ...btnStyle,
            borderColor: "#797979",
            "&:hover": {
              backgroundColor: "#9d9d9d",
            },
          }}
        >
          <MarketDepthIcon sx={{ color: "#424242", fontSize: "1rem" }} />
        </Button>
      </Tooltip>

      <Tooltip arrow title="Chart">
        <Button
          variant="outlined"
          sx={{
            ...btnStyle,
            borderColor: "#797979",
            "&:hover": {
              backgroundColor: "#9d9d9d",
            },
          }}
        >
          <TrendingUpIcon sx={{ color: "#424242", fontSize: "1rem" }} />
        </Button>
      </Tooltip>

      <Tooltip arrow title="Delete">
        <Button
          variant="outlined"
          sx={{
            ...btnStyle,
            borderColor: "#797979",
            "&:hover": {
              backgroundColor: "#9d9d9d",
            },
          }}
        >
          <DeleteIcon sx={{ color: "#424242", fontSize: "1rem" }} />
        </Button>
      </Tooltip>

      <Tooltip arrow title="More">
        <Button
          variant="outlined"
          sx={{
            ...btnStyle,
            borderColor: "#797979",
            "&:hover": {
              backgroundColor: "#9d9d9d",
            },
          }}
        >
          <MoreIcon sx={{ color: "#424242", fontSize: "1rem" }} />
        </Button>
      </Tooltip>
    </Stack>
  );
}
