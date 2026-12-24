import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useState, useEffect } from "react";
import api from "../utils/api.js";

export default function Positions() {
  const [allPositions, setAllPositions] = useState([]);

  useEffect(() => {
    api
      .get("/allPositions")
      .then((res) => {
        setAllPositions(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch Positions:", err);
      });
  });

  return (
    <Container sx={{ pt: "1.5rem", pb: "3rem" }}>
      <Typography
        variant="h5"
        sx={{
          fontSize: "1.25rem",
          color: "#424242",
          fontWeight: 400,
          mb: 3,
        }}
      >
        Positions ({allPositions.length})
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
                Product
              </TableCell>
              <TableCell sx={{ color: "#9b9b9b", fontWeight: 400 }}>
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
                Avg.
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
                P&amp;L
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "#9b9b9b", fontWeight: 400 }}
              >
                Chg.
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {allPositions.map((stock) => {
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
                  <TableCell sx={{ color: "#666", py: 1.5 }}>
                    {stock.product}
                  </TableCell>
                  <TableCell sx={{ color: "#424242" }}>{stock.name}</TableCell>
                  <TableCell align="right" sx={{ color: "#424242" }}>
                    {stock.qty}
                  </TableCell>
                  <TableCell align="right" sx={{ color: "#424242" }}>
                    {stock.avg.toFixed(2)}
                  </TableCell>
                  <TableCell align="right" sx={{ color: "#424242" }}>
                    {stock.price.toFixed(2)}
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
                    {stock.day}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}
