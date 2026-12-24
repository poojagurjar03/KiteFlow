import { useState } from "react";
import { Container, Box, Tabs, Tab, Typography } from "@mui/material";
import GavelOutlinedIcon from "@mui/icons-material/GavelOutlined";

export default function Bids() {
  const [tab, setTab] = useState(0);

  return (
    <Container sx={{ pt: "1rem", pb: "3rem" }}>
      <Box sx={{ borderBottom: "1px solid #e5e5e5" }}>
        <Tabs
          value={tab}
          onChange={(_, newValue) => setTab(newValue)}
          textColor="inherit"
          slotProps={{ indicator: { style: { backgroundColor: "#DF514C" } } }}
        >
          <Tab
            label="IPO"
            sx={{ textTransform: "none", fontSize: "0.95rem" }}
          />
          <Tab
            label="Govt. securities"
            sx={{ textTransform: "none", fontSize: "0.95rem" }}
          />
          <Tab
            label="Auctions"
            sx={{ textTransform: "none", fontSize: "0.95rem" }}
          />
        </Tabs>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "55vh",
          textAlign: "center",
        }}
      >
        <GavelOutlinedIcon sx={{ fontSize: "4rem", color: "#d4d4d4", mb: 2 }} />
        <Typography sx={{ color: "#9b9b9b", fontSize: "1rem" }}>
          {tab === 0 && "There are no active IPOs right now."}
          {tab === 1 && "There are no active government securities bids."}
          {tab === 2 && "There are no active auctions right now."}
        </Typography>
      </Box>
    </Container>
  );
}
