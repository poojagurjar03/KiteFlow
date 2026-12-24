import {
  Container,
  Box,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Link,
} from "@mui/material";
import { useState } from "react";

const chargeData = {
  equity: {
    headers: [
      "",
      "Equity delivery",
      "Equity intraday",
      "F&O - Futures",
      "F&O - Options",
    ],
    rows: [
      [
        "Brokerage",
        "Zero Brokerage",
        "0.03% or Rs. 20/executed order whichever is lower",
        "0.03% or Rs. 20/executed order whichever is lower",
        "Flat Rs. 20 per executed order",
      ],
      [
        "STT/CTT",
        "0.1% on buy & sell",
        "0.025% on the sell side",
        "0.02% on the sell side",
        "0.1% on sell side (on premium)",
      ],
      [
        "Transaction charges",
        "NSE: 0.00297%\nBSE: 0.00375%",
        "NSE: 0.00297%\nBSE: 0.00375%",
        "NSE: 0.00173%\nBSE: 0",
        "NSE: 0.03503% (on premium)\nBSE: 0.0325% (on premium)",
      ],
      [
        "GST",
        "18% on (brokerage + SEBI charges + transaction charges)",
        "18% on (brokerage + SEBI charges + transaction charges)",
        "18% on (brokerage + SEBI charges + transaction charges)",
        "18% on (brokerage + SEBI charges + transaction charges)",
      ],
      [
        "SEBI charges",
        "₹10 / crore",
        "₹10 / crore",
        "₹10 / crore",
        "₹10 / crore",
      ],
      [
        "Stamp charges",
        "0.015% or ₹1500 / crore on buy side",
        "0.003% or ₹300 / crore on buy side",
        "0.002% or ₹200 / crore on buy side",
        "0.003% or ₹300 / crore on buy side",
      ],
    ],
  },
  currency: {
    headers: ["", "Currency futures", "Currency options"],
    rows: [
      [
        "Brokerage",
        "0.03% or ₹ 20/executed order whichever is lower",
        "₹ 20/executed order",
      ],
      ["STT/CTT", "No STT", "No STT"],
      [
        "Transaction charges",
        "NSE: 0.00035%\nBSE: 0.00045%",
        "NSE: 0.0311%\nBSE: 0.001%",
      ],
      [
        "GST",
        "18% on (brokerage + SEBI charges + transaction charges)",
        "18% on (brokerage + SEBI charges + transaction charges)",
      ],
      ["SEBI charges", "₹10 / crore", "₹10 / crore"],
      [
        "Stamp charges",
        "0.0001% or ₹10 / crore on buy side",
        "0.0001% or ₹10 / crore on buy side",
      ],
    ],
  },
  commodity: {
    headers: ["", "Commodity futures", "Commodity options"],
    rows: [
      [
        "Brokerage",
        "0.03% or Rs. 20/executed order whichever is lower",
        "₹ 20/executed order",
      ],
      ["STT/CTT", "0.01% on sell side (Non-Agri)", "0.05% on sell side"],
      [
        "Transaction charges",
        "MCX: 0.0021%\nNSE: 0.0001%",
        "MCX: 0.0418%\nNSE: 0.001%",
      ],
      [
        "GST",
        "18% on (brokerage + SEBI charges + transaction charges)",
        "18% on (brokerage + SEBI charges + transaction charges)",
      ],
      [
        "SEBI charges",
        "Agri:\n₹1 / crore\nNon-agri:\n₹10 / crore",
        "₹10 / crore",
      ],
      [
        "Stamp charges",
        "0.002% or ₹200 / crore on buy side",
        "0.003% or ₹300 / crore on buy side",
      ],
    ],
  },
  usequity: {
    headers: ["", "US Equity"],
    rows: [
      ["Brokerage", "0.10% (Min $0.01, Max $10 on Buy/Sell)"],
      [
        "Transaction charges",
        "SEC Fees: 0.00206% on sell trade value\nFINRA fee: $0.000195 per share (max $9.79) on sell quantity*\nIFSCA Turnover Fee: 0.005% on trade value (Buy & Sell)",
      ],
    ],
  },
};

export default function Brokerage() {
  const [tab, setTab] = useState("equity");
  const current = chargeData[tab];

  return (
    <Container maxWidth={false} sx={{ py: 5 }}>
      <Box sx={{ borderBottom: 1, borderColor: "#e0e0e0", mb: 4 }}>
        <Tabs
          value={tab}
          onChange={(_, newVal) => setTab(newVal)}
          sx={{
            "& .MuiTab-root": {
              textTransform: "none",
              fontSize: "1.7rem",
              fontWeight: 500,
              color: "#387ed1",
              "&.Mui-selected": {
                color: "#424242",
              },
            },
            "& .MuiTabs-indicator": {
              backgroundColor: "#387ed1",
              height: 3,
            },
          }}
        >
          <Tab label="Equity" value="equity" />
          <Tab label="Currency" value="currency" />
          <Tab label="Commodity" value="commodity" />
          <Tab label="US Equity" value="usequity" />
        </Tabs>
      </Box>

      <TableContainer sx={{ border: "1px solid #e0e0e0", borderRadius: "4px" }}>
        <Table>
          <TableHead>
            <TableRow>
              {current.headers.map((header, idx) => (
                <TableCell
                  key={idx}
                  sx={{
                    fontWeight: 500,
                    color: "#424242",
                    fontSize: "0.95rem",
                    borderBottom: "1px solid #e0e0e0",
                  }}
                >
                  {header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {current.rows.map((row, rowIdx) => (
              <TableRow
                key={rowIdx}
                sx={{
                  "&:nth-of-type(even)": { backgroundColor: "#fbfbfb" },
                  "& td": { borderBottom: "none", verticalAlign: "top" },
                }}
              >
                {row.map((cell, cellIdx) => (
                  <TableCell
                    key={cellIdx}
                    sx={{
                      color: cellIdx === 0 ? "#666666" : "#424242",
                      fontSize: "0.9rem",
                      lineHeight: 1.7,
                      whiteSpace: "pre-line",
                    }}
                  >
                    {cell}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Typography
        variant="h6"
        sx={{ textAlign: "center", mt: 4, fontWeight: 400, color: "#424242" }}
      >
        <Link
          href="https://zerodha.com/brokerage-calculator"
          target="_blank"
          rel="noopener noreferrer"
          underline="none"
          sx={{ color: "#387ed1" }}
        >
          Calculate your costs upfront
        </Link>{" "}
        using our brokerage calculator
      </Typography>
    </Container>
  );
}
