import {
  Container,
  Typography,
  Box,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useState, useEffect } from "react";
import api from "../utils/api.js";
import { VerticalGraph } from "../components/VerticalGraph.jsx";

export default function Holdings() {
  const [allHoldings, setAllHoldings] = useState([]);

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

  const isTotalProfit = totalPnL >= 0;

  const splitAmount = (val) => {
    const [whole, decimal] = Number(val)
      .toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
      .split(".");
    return { whole, decimal };
  };

  const inv = splitAmount(totalInvestment);
  const cur = splitAmount(currentValue);

  useEffect(() => {
    api
      .get("/allHoldings")
      .then((res) => {
        setAllHoldings(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch holdings:", err);
      });
  }, []);

  const labels = allHoldings.map((subArray) => subArray["name"]);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  return (
    <Container sx={{ pt: "1.5rem", pb: "3rem" }}>
      <Typography
        variant="h5"
        sx={{
          fontSize: "1.3rem",
          color: "#424242",
          fontWeight: 400,
          mb: 3,
        }}
      >
        Holdings ({allHoldings.length})
      </Typography>

      <TableContainer
        sx={{
          borderTop: "1px solid #e5e5e5",
          borderBottom: "1px solid #e5e5e5",
        }}
      >
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell
                sx={{
                  color: "#9b9b9b",
                  fontWeight: 400,
                  py: 1.5,
                }}
              >
                Instrument
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "#9b9b9b", fontWeight: 400 }}
              >
                Qty.
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "#9b9b9b", fontWeight: 400 }}
              >
                Avg. cost
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "#9b9b9b", fontWeight: 400 }}
              >
                LTP
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "#9b9b9b", fontWeight: 400 }}
              >
                Cur. val
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "#9b9b9b", fontWeight: 400 }}
              >
                P&amp;L
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "#9b9b9b", fontWeight: 400 }}
              >
                Net chg.
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "#9b9b9b", fontWeight: 400 }}
              >
                Day chg.
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {allHoldings.map((stock) => {
              const curValue = stock.price * stock.qty;
              const pnl = curValue - stock.avg * stock.qty;
              const isProfit = pnl >= 0;

              return (
                <TableRow
                  key={stock.name}
                  sx={{
                    "&:hover": {
                      backgroundColor: "#f9f9f9",
                    },
                  }}
                >
                  <TableCell sx={{ color: "#424242", py: 1.5 }}>
                    {stock.name}
                  </TableCell>
                  <TableCell align="right" sx={{ color: "#424242" }}>
                    {stock.qty}
                  </TableCell>
                  <TableCell align="right" sx={{ color: "#424242" }}>
                    {stock.avg.toFixed(2)}
                  </TableCell>
                  <TableCell align="right" sx={{ color: "#424242" }}>
                    {stock.price.toFixed(2)}
                  </TableCell>
                  <TableCell align="right" sx={{ color: "#424242" }}>
                    {curValue.toFixed(2)}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      color: isProfit ? "#4caf50" : "#DF514C",
                    }}
                  >
                    {pnl.toFixed(2)}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      color: stock.isLoss ? "#DF514C" : "#4caf50",
                    }}
                  >
                    {stock.net}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      color: stock.isLoss ? "#DF514C" : "#4caf50",
                    }}
                  >
                    {stock.day}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 3, sm: 8 }}
        sx={{ mt: 5, mb: 5 }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: "1.6rem",
              fontWeight: 400,
              color: "#424242",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {inv.whole}.
            <Box component="span" sx={{ fontSize: "1rem" }}>
              {inv.decimal}
            </Box>
          </Typography>
          <Typography
            sx={{
              fontSize: "0.85rem",
              color: "#9b9b9b",
              mt: 0.5,
            }}
          >
            Total investment
          </Typography>
        </Box>

        <Box>
          <Typography
            sx={{
              fontSize: "1.6rem",
              fontWeight: 400,
              color: "#424242",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {cur.whole}.
            <Box component="span" sx={{ fontSize: "1rem" }}>
              {cur.decimal}
            </Box>
          </Typography>
          <Typography
            sx={{
              fontSize: "0.85rem",
              color: "#9b9b9b",
              mt: 0.5,
            }}
          >
            Current value
          </Typography>
        </Box>

        <Box>
          <Typography
            sx={{
              fontSize: "1.6rem",
              fontWeight: 400,
              color: isTotalProfit ? "#4caf50" : "#DF514C",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {isTotalProfit ? "+" : ""}
            {totalPnL.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}{" "}
            ({isTotalProfit ? "+" : ""}
            {pnlPercent.toFixed(2)}%)
          </Typography>
          <Typography
            sx={{
              fontSize: "0.85rem",
              color: "#9b9b9b",
              mt: 0.5,
            }}
          >
            P&amp;L
          </Typography>
        </Box>
      </Stack>
      <VerticalGraph data={data} />
    </Container>
  );
}
