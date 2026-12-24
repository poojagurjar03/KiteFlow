import { useState, useEffect } from "react";
import api from "../utils/api";
import { Container, Typography, Box, Stack, Link } from "@mui/material";
import EquityIcon from "@mui/icons-material/DataUsageRounded";
import CommodityIcon from "@mui/icons-material/WaterDropOutlined";
import LinkIcon from "@mui/icons-material/DonutLarge";
import HoldingsIcon from "@mui/icons-material/BusinessCenterOutlined";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import MarketIcon from "@mui/icons-material/TrendingUpOutlined";
import PositionIcon from "@mui/icons-material/DescriptionOutlined";

const miniPositions = [
  { name: "TCS", value: "2,240", width: "75%", isLoss: false },
  { name: "INFY", value: "1,120", width: "45%", isLoss: false },
  { name: "WIPRO", value: "-480", width: "30%", isLoss: true },
];

export default function Summary() {
  const [allHoldings, setAllHoldings] = useState([]);

  useEffect(() => {
    api
      .get("/allHoldings")
      .then((res) => setAllHoldings(res.data))
      .catch((err) => console.error("Failed to fetch holdings:", err));
  }, []);

  const totalInvestment = allHoldings.reduce(
    (sum, stock) => sum + Number(stock.avg) * Number(stock.qty),
    0,
  );
  const currentValue = allHoldings.reduce(
    (sum, stock) => sum + Number(stock.price) * Number(stock.qty),
    0,
  );
  const totalPnL = currentValue - totalInvestment;
  const pnlPercent =
    totalInvestment > 0 ? (totalPnL / totalInvestment) * 100 : 0;
  const isProfit = totalPnL >= 0;

  const [selectedMetric, setSelectedMetric] = useState("currValue");

  const getSelectedValue = () => {
    if (selectedMetric === "invValue") return totalInvestment;
    if (selectedMetric === "p&l") return totalPnL;
    return currentValue;
  };

  const displayedValue = getSelectedValue();

  const formatAmount = (val) =>
    Math.abs(val) >= 1000 ? `${(val / 1000).toFixed(2)}k` : val.toFixed(2);

  const userName = localStorage.getItem("userName") || "User";

  return (
    <Container>
      <Box sx={{ borderBottom: "1px solid #e5e5e5", pt: "2rem" }}>
        <Typography
          variant="h4"
          sx={{ fontSize: "1.8rem", opacity: 0.9, pb: "1rem" }}
        >
          Hi, {userName}
        </Typography>
      </Box>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 3, md: 0 }}
        sx={{
          borderBottom: "1px solid #e5e5e5",
          alignItems: "center",
          pt: "2rem",
        }}
      >
        <Box sx={{ flex: 1, pb: "2.5rem" }}>
          <Stack direction="row" sx={{ alignItems: "center", pb: "1rem" }}>
            <EquityIcon sx={{ fontSize: "1.4rem", color: "#424242" }} />
            <Typography
              variant="subtitle1"
              sx={{ pl: "0.8rem", fontSize: "1.4rem", color: "#424242" }}
            >
              Equity
            </Typography>
          </Stack>

          <Stack direction="row">
            <Box sx={{ borderRight: "1px solid #e5e5e5" }}>
              <Typography
                variant="body1"
                sx={{ fontSize: "3rem", fontWeight: 200, color: "#434343" }}
              >
                1L
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{
                  color: "#434343",
                  opacity: 0.7,
                  pr: "1.5rem",
                }}
              >
                Margin available
              </Typography>
            </Box>
            <Box sx={{ pl: "1rem", gap: 1 }}>
              <Typography
                variant="subtitle1"
                sx={{ color: "rgba(67, 67, 67, 0.7)", lineHeight: 3 }}
              >
                Margins used{" "}
                <Box component="span" sx={{ color: "#434343" }}>
                  0
                </Box>
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{ color: "rgba(67, 67, 67, 0.7)" }}
              >
                Opening balance{" "}
                <Box component="span" sx={{ color: "#434343" }}>
                  1L
                </Box>
              </Typography>
              <Stack
                direction="row"
                sx={{ display: "flex", alignItems: "center", mt: 1 }}
              >
                <LinkIcon sx={{ color: "#4184f3", fontSize: "0.8rem" }} />
                <Link
                  underline="none"
                  href="#"
                  sx={{
                    pl: "0.3rem",
                    cursor: "pointer",
                    "&:hover": { color: "#d54c4c" },
                  }}
                >
                  View Statement
                </Link>
              </Stack>
            </Box>
          </Stack>
        </Box>

        <Box sx={{ flex: 1, pb: "2.5rem" }}>
          <Stack direction="row" sx={{ alignItems: "center", pb: "1rem" }}>
            <CommodityIcon sx={{ fontSize: "1.4rem", color: "#424242" }} />
            <Typography
              variant="subtitle1"
              sx={{ pl: "0.8rem", fontSize: "1.4rem", color: "#424242" }}
            >
              Commodity
            </Typography>
          </Stack>

          <Stack direction="row">
            <Box sx={{ borderRight: "1px solid #e5e5e5" }}>
              <Typography
                variant="body1"
                sx={{ fontSize: "3rem", fontWeight: 200, color: "#434343" }}
              >
                50K
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{
                  color: "#434343",
                  opacity: 0.7,
                  pr: "1.5rem",
                }}
              >
                Margin available
              </Typography>
            </Box>
            <Box sx={{ pl: "1rem" }}>
              <Typography
                variant="subtitle1"
                sx={{ color: "rgba(67, 67, 67, 0.7)", lineHeight: 3 }}
              >
                Margins used{" "}
                <Box component="span" sx={{ color: "#434343" }}>
                  0
                </Box>
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{ color: "rgba(67, 67, 67, 0.7)" }}
              >
                Opening balance{" "}
                <Box component="span" sx={{ color: "#434343" }}>
                  50K
                </Box>
              </Typography>
              <Stack
                direction="row"
                sx={{ display: "flex", alignItems: "center", mt: 1 }}
              >
                <LinkIcon sx={{ color: "#4184f3", fontSize: "0.8rem" }} />
                <Link
                  underline="none"
                  href="#"
                  sx={{
                    pl: "0.3rem",
                    cursor: "pointer",
                    "&:hover": { color: "#d54c4c" },
                  }}
                >
                  View Statement
                </Link>
              </Stack>
            </Box>
          </Stack>
        </Box>
      </Stack>

      <Box
        sx={{
          borderBottom: "1px solid #e5e5e5",
          alignItems: "center",
          pt: "2rem",
          pb: "2.5rem",
          mb: "2rem",
        }}
      >
        <Stack direction="row" sx={{ alignItems: "center" }}>
          <HoldingsIcon sx={{ fontSize: "1.4rem", color: "#424242" }} />
          <Typography
            variant="subtitle1"
            sx={{ pl: "0.8rem", fontSize: "1.4rem", color: "#424242" }}
          >
            Holdings ({allHoldings.length})
          </Typography>
        </Stack>

        <Stack direction="row">
          <Box sx={{ borderRight: "1px solid #e5e5e5" }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: "baseline" }}>
              <Typography
                variant="body1"
                sx={{
                  fontSize: "3rem",
                  fontWeight: 200,
                  color: isProfit ? "#4caf50" : "#df514c",
                }}
              >
                {isProfit ? "+" : ""}
                {formatAmount(totalPnL)}
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{
                  color: isProfit ? "#4caf50" : "#df514c",
                  pr: "1.5rem",
                  fontWeight: 300,
                }}
              >
                {isProfit ? "+" : ""}
                {pnlPercent.toFixed(2)}%
              </Typography>
            </Stack>
            <Typography
              variant="subtitle1"
              sx={{
                color: "#434343",
                opacity: 0.7,
                pr: "1.5rem",
              }}
            >
              P&L
            </Typography>
          </Box>
          <Box sx={{ pl: "1rem" }}>
            <Typography
              variant="subtitle1"
              sx={{ color: "rgba(67, 67, 67, 0.7)", lineHeight: 3 }}
            >
              Current value{" "}
              <Box component="span" sx={{ color: "#434343" }}>
                {formatAmount(currentValue)}
              </Box>
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{ color: "rgba(67, 67, 67, 0.7)" }}
            >
              Investment{" "}
              <Box component="span" sx={{ color: "#434343" }}>
                {formatAmount(totalInvestment)}
              </Box>
            </Typography>
          </Box>
        </Stack>

        <Box
          sx={{
            display: "flex",
            width: "100%",
            maxWidth: "650px",
            height: "50px",
            mt: 3,
            overflow: "hidden",
          }}
        >
          <Box sx={{ width: "35%", backgroundColor: "#4184f3" }} />
          <Box sx={{ width: "25%", backgroundColor: "#00c853" }} />
          <Box sx={{ width: "18%", backgroundColor: "#7e57c2" }} />
          <Box sx={{ width: "12%", backgroundColor: "#26c6da" }} />
          <Box sx={{ width: "10%", backgroundColor: "#ffb300" }} />
        </Box>

        <Stack direction="row" sx={{ alignItems: "center", mt: 1 }}>
          <Typography
            variant="subtitle1"
            sx={{
              fontSize: "1.4rem",
              color:
                selectedMetric === "p&l"
                  ? isProfit
                    ? "#4caf50"
                    : "#df514c"
                  : "#424242",
              pr: "2rem",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {selectedMetric === "p&l" && isProfit ? "+" : ""}₹
            {displayedValue.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </Typography>

          <RadioGroup
            row
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value)}
            name="row-radio-buttons-group"
          >
            <FormControlLabel
              value="currValue"
              control={<Radio size="small" />}
              label="Current value"
              sx={{ color: "#424242", opacity: 0.8 }}
            />
            <FormControlLabel
              value="invValue"
              control={<Radio size="small" />}
              label="Investment value"
              sx={{ color: "#424242", opacity: 0.8 }}
            />
            <FormControlLabel
              value="p&l"
              control={<Radio size="small" />}
              label="P&L"
              sx={{ color: "#424242", opacity: 0.8 }}
            />
          </RadioGroup>
        </Stack>
      </Box>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={4}
        sx={{
          borderBottom: "1px solid #e5e5e5",
          alignItems: "flex-start",
          pb: "2.5rem",
          mb: "2rem",
        }}
      >
        <Box sx={{ flex: 1, width: "100%" }}>
          <Stack direction="row" sx={{ alignItems: "center", mb: 2 }}>
            <MarketIcon sx={{ fontSize: "1.4rem", color: "#424242" }} />
            <Typography
              variant="subtitle1"
              sx={{ pl: "0.8rem", fontSize: "1.4rem", color: "#424242" }}
            >
              Market overview
            </Typography>
          </Stack>

          <Box sx={{ width: "100%", height: "140px", position: "relative" }}>
            <svg
              viewBox="0 0 300 100"
              width="100%"
              height="100%"
              preserveAspectRatio="none"
            >
              <line
                x1="0"
                y1="25"
                x2="300"
                y2="25"
                stroke="#f1f1f1"
                strokeWidth="1"
              />
              <line
                x1="0"
                y1="50"
                x2="300"
                y2="50"
                stroke="#f1f1f1"
                strokeWidth="1"
              />
              <line
                x1="0"
                y1="75"
                x2="300"
                y2="75"
                stroke="#f1f1f1"
                strokeWidth="1"
              />
              <polyline
                fill="none"
                stroke="#4184f3"
                strokeWidth="2"
                points="0,85 35,78 70,65 110,70 150,48 190,52 230,35 270,28 300,20"
              />
            </svg>
            <Typography sx={{ fontSize: "0.75rem", color: "#9b9b9b", mt: 0.5 }}>
              NIFTY 50
            </Typography>
          </Box>
        </Box>

        <Box sx={{ flex: 1, width: "100%" }}>
          <Stack direction="row" sx={{ alignItems: "center", mb: 2 }}>
            <PositionIcon sx={{ fontSize: "1.4rem", color: "#424242" }} />
            <Typography
              variant="subtitle1"
              sx={{ pl: "0.8rem", fontSize: "1.4rem", color: "#424242" }}
            >
              Positions ({miniPositions.length})
            </Typography>
          </Stack>

          <Stack spacing={2}>
            {miniPositions.map((pos) => (
              <Box key={pos.name}>
                <Stack
                  direction="row"
                  sx={{ mb: 0.5, justifyContent: "space-between" }}
                >
                  <Typography sx={{ fontSize: "0.85rem", color: "#666666" }}>
                    {pos.name}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.85rem",
                      color: pos.isLoss ? "#DF514C" : "#4caf50",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {pos.value}
                  </Typography>
                </Stack>
                <Box
                  sx={{
                    width: "100%",
                    height: "6px",
                    backgroundColor: "#f1f1f1",
                    borderRadius: "3px",
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      width: pos.width,
                      height: "100%",
                      backgroundColor: pos.isLoss ? "#DF514C" : "#4caf50",
                    }}
                  />
                </Box>
              </Box>
            ))}
          </Stack>
        </Box>
      </Stack>
    </Container>
  );
}
