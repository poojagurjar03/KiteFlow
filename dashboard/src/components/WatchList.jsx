import {
  Stack,
  Box,
  InputBase,
  InputAdornment,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/SearchOutlined";
import { watchlists } from "../data/data";
import { useState } from "react";
import SettingsIcon from "@mui/icons-material/SettingsOutlined";
import WatchListItem from "./WatchListItem";

const bars = [1, 2, 3, 4, 5, 6, 7];

export default function WatchList() {
  const [activeTab, setTab] = useState(1);
  const [search, setSearch] = useState("");
  const filteredStocks = watchlists.filter((stock) =>
    stock.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <Stack
      direction="column"
      sx={{
        borderRight: "1px solid #e5e5e5",
        width: { xs: "100%", md: "472px" },
        height: "calc(100vh - 64px)",
        flexShrink: 0,
        boxSizing: "border-box",
        pl: 1,
      }}
    >
      <Box sx={{ width: "100%" }}>
        <InputBase
          fullWidth
          placeholder="Search (infy bse, nifty fut, etc)"
          startAdornment={
            <InputAdornment position="start">
              <SearchIcon sx={{ color: "#444444", opacity: 0.6 }} />
            </InputAdornment>
          }
          endAdornment={
            <InputAdornment position="end">
              <Typography sx={{ fontSize: "0.85rem", color: "#9b9b9b" }}>
                {filteredStocks.length} / 50
              </Typography>
            </InputAdornment>
          }
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            position: "sticky",
            py: 1,
            px: 1,
            fontSize: "0.9rem",
            backgroundColor: "#ffffff",
            borderBottom: "1px solid #f1f1f1",
            boxShadow: "0 2px 4px rgba(0, 0, 0, 0.04)",
          }}
        />
      </Box>

      <Box sx={{ flexGrow: 1, overflowY: "auto" }}>
        {filteredStocks.map((stock) => (
          <WatchListItem key={stock.name} stock={stock} />
        ))}
      </Box>

      <Stack
        direction="row"
        sx={{
          alignItems: "center",
          position: "sticky",
          bottom: 0,
          backgroundColor: "#ffffff",
          borderTop: "1px solid #e5e5e5",
          height: "60px",
        }}
      >
        {bars.map((bar) => (
          <Box
            key={bar}
            onClick={() => setTab(bar)}
            sx={{
              px: 2,
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRight: "1px solid #f1f1f1",
              cursor: "pointer",
              fontSize: "1.1rem",
              fontWeight: activeTab === bar ? 600 : 400,
              color: activeTab === bar ? "#DF514C" : "#666666",
              backgroundColor: activeTab === bar ? "#f9f9f9" : "transparent",
              "&:hover": {
                color: "#DF514C",
              },
            }}
          >
            {bar}
          </Box>
        ))}

        <Box
          sx={{
            ml: "auto",
            pr: 2,
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
            color: "#666666",
            "&:hover": { color: "#DF514C" },
          }}
        >
          <SettingsIcon sx={{ fontSize: "1.1rem" }} />
        </Box>
      </Stack>
    </Stack>
  );
}
