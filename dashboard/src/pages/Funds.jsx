import {
  Container,
  Typography,
  Box,
  Stack,
  Button,
  Divider,
} from "@mui/material";
import EquityIcon from "@mui/icons-material/DataUsageRounded";
import CommodityIcon from "@mui/icons-material/WaterDropOutlined";
import { equityFunds, commodityFunds } from "../data/data";

function MarginCard({ title, icon, rows }) {
  // Find where the divider sits in the array
  const dividerIndex = rows.findIndex((row) => row.divider);

  return (
    <Box sx={{ flex: 1, width: "100%" }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 2 }}>
        {icon}
        <Typography sx={{ fontSize: "1.1rem", color: "#424242" }}>
          {title}
        </Typography>
      </Stack>

      <Box sx={{ border: "1px solid #e5e5e5", p: 3 }}>
        <Stack spacing={1.5}>
          {rows.map((row, idx) => {
            if (row.divider) {
              return <Divider key={idx} sx={{ my: 1 }} />;
            }

            const isAboveDivider = dividerIndex !== -1 && idx < dividerIndex;

            return (
              <Stack
                key={row.label}
                direction="row"
                sx={{ alignItems: "center", width: "100%" }}
              >
                <Typography
                  sx={{
                    fontSize: "1.1rem",
                    color: "#666666",
                    flex: 1,
                    opacity: 0.8,
                  }}
                >
                  {row.label}
                </Typography>
                <Typography
                  sx={{
                    fontSize: isAboveDivider ? "1.4rem" : "1rem",
                    fontWeight: 400,
                    color: row.highlight ? "#4184f3" : "#424242",
                    textAlign: "right",
                    fontVariantNumeric: "tabular-nums",
                    minWidth: "110px",
                  }}
                >
                  {row.value}
                </Typography>
              </Stack>
            );
          })}
        </Stack>
      </Box>
    </Box>
  );
}

export default function Funds() {
  return (
    <Container sx={{ pt: "1.5rem", pb: "3rem" }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.5}
        sx={{
          alignItems: { xs: "flex-start", sm: "center" },
          mb: 4,
          justifyContent: "flex-end",
        }}
      >
        <Typography sx={{ fontSize: "0.85rem", color: "#9b9b9b", mr: 1 }}>
          Instant, zero-cost fund transfers with UPI
        </Typography>
        <Stack direction="row" spacing={1.5}>
          <Button
            variant="contained"
            disableElevation
            sx={{
              backgroundColor: "#4caf50",
              textTransform: "none",
              px: 2.5,
              "&:hover": { backgroundColor: "#43a047" },
            }}
          >
            Add funds
          </Button>
          <Button
            variant="contained"
            disableElevation
            sx={{
              backgroundColor: "#4184f3",
              textTransform: "none",
              px: 2.5,
              "&:hover": { backgroundColor: "#336fd1" },
            }}
          >
            Withdraw
          </Button>
        </Stack>
      </Stack>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={4}
        sx={{ alignItems: "flex-start" }}
      >
        <MarginCard
          title="Equity"
          icon={<EquityIcon sx={{ fontSize: "1.2rem", color: "#424242" }} />}
          rows={equityFunds}
        />
        <MarginCard
          title="Commodity"
          icon={<CommodityIcon sx={{ fontSize: "1.2rem", color: "#424242" }} />}
          rows={commodityFunds}
        />
      </Stack>
    </Container>
  );
}
