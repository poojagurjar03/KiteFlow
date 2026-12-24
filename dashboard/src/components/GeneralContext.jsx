import React, { useState } from "react";
import BuyActionWindow from "./BuyActionWindow";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

export const GeneralContextObj = React.createContext({
  openBuyWindow: (uid, mode) => {},
  closeBuyWindow: () => {},
  ordersUpdated: 0,
  triggerOrdersRefresh: () => {},
  showToast: (message, severity) => {},
});

export default function GeneralContext({ children }) {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [selectedStockUID, setSelectedStockUID] = useState("");
  const [orderMode, setOrderMode] = useState("BUY");
  const [selectedStockPrice, setSelectedStockPrice] = useState(0);
  const [ordersUpdated, setOrdersUpdated] = useState(0);

  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleOpenBuyWindow = (uid, mode = "BUY", price) => {
    setIsBuyWindowOpen(true);
    setSelectedStockUID(uid);
    setOrderMode(mode);
    setSelectedStockPrice(price);
  };

  const handleCloseBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedStockUID("");
    setSelectedStockPrice(0);
  };

  const handleTriggerOrdersRefresh = () => {
    setOrdersUpdated((prev) => prev + 1);
  };

  const handleShowToast = (message, severity = "success") => {
    setToast({ open: true, message, severity });
  };

  const handleCloseToast = (event, reason) => {
    if (reason === "clickaway") return;
    setToast((prev) => ({ ...prev, open: false }));
  };

  return (
    <GeneralContextObj.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
        ordersUpdated: ordersUpdated,
        triggerOrdersRefresh: handleTriggerOrdersRefresh,
        showToast: handleShowToast,
      }}
    >
      {children}
      {isBuyWindowOpen && (
        <BuyActionWindow
          uid={selectedStockUID}
          mode={orderMode}
          defaultPrice={selectedStockPrice}
        />
      )}
      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={handleCloseToast}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseToast}
          severity={toast.severity}
          variant="filled"
          sx={{ width: "100%", fontWeight: 500 }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </GeneralContextObj.Provider>
  );
}
