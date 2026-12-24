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
import { DoughnoutChart } from "./DoughnoutChart";

const bars = [1, 2, 3, 4, 5, 6, 7];

const labels = watchlists.map((subArray) => subArray["name"]);

const data = {
  labels,
  datasets: [
    {
      label: "Price",
      data: watchlists.map((stock) => stock.price),
      backgroundColor: [
        "rgba(255, 99, 132, 0.5)",
        "rgba(54, 162, 235, 0.5)",
        "rgba(255, 206, 86, 0.5)",
        "rgba(75, 192, 192, 0.5)",
        "rgba(153, 102, 255, 0.5)",
        "rgba(255, 159, 64, 0.5)",
      ],
      borderColor: [
        "rgba(255, 99, 132, 1)",
        "rgba(54, 162, 235, 1)",
        "rgba(255, 206, 86, 1)",
        "rgba(75, 192, 192, 1)",
        "rgba(153, 102, 255, 1)",
        "rgba(255, 159, 64, 1)",
      ],
      borderWidth: 1,
    },
  ],
};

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
        overflowY: "auto",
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

      <Box sx={{ flexShrink: 0 }}>
        {filteredStocks.map((stock) => (
          <WatchListItem key={stock.name} stock={stock} />
        ))}
      </Box>

      <Stack
        direction="row"
        sx={{
          alignItems: "center",
          bottom: 0,
          backgroundColor: "#ffffff",
          borderTop: "1px solid #e5e5e5",
          height: "60px",
          flexShrink: 0,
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
      <Box
        sx={{
          p: 2,
          width: "100%",
          maxWidth: "420px",
          mx: "auto",
          flexShrink: 0,
        }}
      >
        <DoughnoutChart data={data} />
      </Box>
    </Stack>
  );
}
