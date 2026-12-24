import { useState, useContext, useEffect } from "react";
import api from "../utils/api.js";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Stack,
} from "@mui/material";
import { GeneralContextObj } from "./GeneralContext";

export default function BuyActionWindow({
  uid,
  mode = "BUY",
  defaultPrice = 0,
}) {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);

  useEffect(() => {
    setStockPrice(defaultPrice);
  }, [defaultPrice]);

  const generalContext = useContext(GeneralContextObj);
  const isSell = mode === "SELL";
  const accentColor = isSell ? "#df514c" : "#4184f3";

  const handleBuyClick = () => {
    api
      .post("/newOrder", {
        name: uid,
        qty: Number(stockQuantity),
        price: Number(stockPrice),
        mode: mode,
      })
      .then(() => {
        generalContext.triggerOrdersRefresh();
        generalContext.showToast(
          `${mode} order placed: ${stockQuantity} × ${uid}`,
          "success",
        );
        generalContext.closeBuyWindow();
      })
      .catch((err) => {
        console.error("Failed to place order:", err);
      });
  };

  const handleCancelClick = () => {
    generalContext.closeBuyWindow();
  };

  return (
    <Paper
      elevation={6}
      sx={{
        position: "fixed",
        bottom: 24,
        left: "50%",
        transform: "translateX(-50%)",
        width: 380,
        zIndex: 1300,
        borderRadius: 2,
        overflow: "hidden",
        border: "1px solid #e0e0e0",
      }}
    >
      <Box
        sx={{
          bgcolor: accentColor,
          color: "#fff",
          px: 2,
          py: 1.2,
        }}
      >
        <Typography variant="subtitle1" fontWeight={600}>
          {isSell ? "Sell" : "Buy"} {uid}
        </Typography>
      </Box>

      <Box sx={{ p: 2 }}>
        <Stack direction="row" spacing={2}>
          <TextField
            label="Qty."
            type="number"
            size="small"
            fullWidth
            onChange={(e) => setStockQuantity(e.target.value)}
            value={stockQuantity}
            slotProps={{ htmlInput: { min: 1 } }}
          />
          <TextField
            label="Price"
            type="number"
            size="small"
            fullWidth
            onChange={(e) => setStockPrice(e.target.value)}
            value={stockPrice}
            slotProps={{ htmlInput: { step: 0.05, min: 0 } }}
          />
        </Stack>
      </Box>

      <Box
        sx={{
          bgcolor: "#f9f9f9",
          px: 2,
          py: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #eee",
        }}
      >
        <Typography variant="caption" color="text.secondary">
          Margin required ₹
          {(Number(stockQuantity) * Number(stockPrice)).toFixed(2)}
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button
            variant="contained"
            size="small"
            onClick={handleBuyClick}
            sx={{
              bgcolor: accentColor,
              textTransform: "none",
            }}
          >
            {isSell ? "Sell" : "Buy"}
          </Button>
          <Button
            variant="outlined"
            size="small"
            color="inherit"
            onClick={handleCancelClick}
            sx={{ textTransform: "none" }}
          >
            Cancel
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
}
