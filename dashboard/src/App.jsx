import TopBar from "./components/TopBar";
import WatchList from "./components/WatchList";
import { Stack, Box } from "@mui/material";
import { Routes, Route } from "react-router";
import Bids from "./pages/Bids";
import Funds from "./pages/Funds";
import Holdings from "./pages/Holdings";
import Orders from "./pages/Orders";
import Positions from "./pages/Positions";
import Summary from "./pages/Summary";

export default function App() {
  return (
    <>
      <TopBar />
      <Stack
        direction="row"
        sx={{ height: "calc(100vh - 64px)", overflow: "hidden" }}
      >
        <WatchList />
        <Box
          sx={{
            flexGrow: 1,
            p: 3,
            height: "100%",
            overflowY: "auto",
          }}
        >
          <Routes>
            <Route path="/" element={<Summary />} />
            <Route path="/dashboard" element={<Summary />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/holdings" element={<Holdings />} />
            <Route path="/positions" element={<Positions />} />
            <Route path="/bids" element={<Bids />} />
            <Route path="/funds" element={<Funds />} />
          </Routes>
        </Box>
      </Stack>
    </>
  );
}
