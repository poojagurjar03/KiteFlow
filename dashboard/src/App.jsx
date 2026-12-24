import { useEffect, useState } from "react";
import TopBar from "./components/TopBar";
import WatchList from "./components/WatchList";
import { Stack, Box } from "@mui/material";
import { Routes, Route } from "react-router-dom";
import Bids from "./pages/Bids";
import Funds from "./pages/Funds";
import Holdings from "./pages/Holdings";
import Orders from "./pages/Orders";
import Positions from "./pages/Positions";
import Summary from "./pages/Summary";
import GeneralContext from "./components/GeneralContext";

export default function App() {
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("token");
    const urlName = params.get("name");

    if (urlToken) {
      localStorage.setItem("token", urlToken);
      if (urlName) {
        localStorage.setItem("userName", urlName);
      }

      window.history.replaceState({}, document.title, window.location.pathname);
    }

    const FRONTEND_URL =
      import.meta.env.VITE_FRONTEND_URL || "http://localhost:5173";

    const savedToken = localStorage.getItem("token");
    if (!savedToken) {
      window.location.href = `${FRONTEND_URL}/signup`;
      return;
    }

    setIsAuthReady(true);
  }, []);

  if (!isAuthReady) {
    return null;
  }

  return (
    <>
      <TopBar />
      <Stack
        direction="row"
        sx={{
          height: "calc(100vh - 64px)",
          overflow: "hidden",
        }}
      >
        <GeneralContext>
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
        </GeneralContext>
      </Stack>
    </>
  );
}
