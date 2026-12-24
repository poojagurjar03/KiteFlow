import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api.js";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Button,
} from "@mui/material";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import { GeneralContextObj } from "../components/GeneralContext";

export default function Orders() {
  const [allOrders, setAllOrders] = useState([]);
  const { ordersUpdated } = useContext(GeneralContextObj);

  useEffect(() => {
    api
      .get("/allOrders")
      .then((res) => {
        setAllOrders(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch orders:", err);
      });
  }, [ordersUpdated]);

  if (allOrders.length === 0) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "60vh",
          textAlign: "center",
          gap: 2,
        }}
      >
        <MenuBookOutlinedIcon
          sx={{ fontSize: "4.5rem", color: "#d4d4d4", mb: 2 }}
        />
        <Typography color="text.secondary">
          You haven't placed any orders today
        </Typography>
        <Button
          component={Link}
          to="/"
          variant="contained"
          disableElevation
          sx={{ bgcolor: "#4184f3", textTransform: "none" }}
        >
          Get started
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography
        variant="h6"
        sx={{ mb: 2, fontWeight: 500, color: "#424242" }}
      >
        Orders ({allOrders.length})
      </Typography>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ border: "1px solid #e5e5e5", borderRadius: 1 }}
      >
        <Table size="small">
          <TableHead>
            <TableRow sx={{ bgcolor: "#f9f9f9" }}>
              <TableCell sx={{ fontWeight: 600, color: "#666666" }}>
                Instrument
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: 600, color: "#666666" }}
              >
                Qty.
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: 600, color: "#666666" }}
              >
                Price
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: 600, color: "#666666" }}
              >
                Total Value
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: 600, color: "#666666" }}
              >
                Mode
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {allOrders.map((order, index) => {
              const isSell = order.mode === "SELL";
              const total = Number(order.qty) * Number(order.price);

              return (
                <TableRow
                  key={order._id || index}
                  sx={{
                    "&:hover": { bgcolor: "#fafafa" },
                    "&:last-child td, &:last-child th": { border: 0 },
                  }}
                >
                  <TableCell sx={{ fontWeight: 500, color: "#424242" }}>
                    {order.name}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {order.qty}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    ₹{Number(order.price).toFixed(2)}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    ₹{total.toFixed(2)}
                  </TableCell>
                  <TableCell align="center">
                    <Chip
                      label={order.mode}
                      size="small"
                      sx={{
                        fontWeight: 600,
                        fontSize: "0.7rem",
                        minWidth: 52,
                        bgcolor: isSell ? "#fdecea" : "#e8f0fe",
                        color: isSell ? "#df514c" : "#4184f3",
                      }}
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
