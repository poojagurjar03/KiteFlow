import { Container, Box, Typography, Stack } from "@mui/material";
import PricingImg from "../../assets/pricing0.svg";
import IntraPriceImg from "../../assets/intradayTrades.svg";

export default function Hero() {
  return (
    <Container
      maxWidth={false}
      disableGutters
      sx={{ py: { xs: 5, md: 8 }, px: "5px" }}
    >
      <Box
        sx={{
          display: "block",
          pb: { xs: 5, md: 8 },
        }}
      >
        <Typography
          component="h1"
          variant="h2"
          sx={{
            fontWeight: 500,
            fontSize: "2rem",
            textAlign: "center",
            color: "#424242",
            mb: "1rem",
            mt: "3rem",
          }}
        >
          Charges
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: "#424242",
            fontWeight: 400,
            textAlign: "center",
            fontSize: "1.5rem",
            mb: "1rem",
            opacity: 0.6,
          }}
        >
          List of all charges and taxes
        </Typography>
      </Box>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 4, md: 6 }}
        sx={{
          alignItems: "flex-start",
          mb: "5rem",
          mt: "3rem",
        }}
      >
        <Box sx={{ flex: 1, alignItems: "center" }}>
          <Box
            component="img"
            src={PricingImg}
            alt="Pricing Image"
            sx={{
              width: "auto",
              maxWidth: "250px",
              height: "auto",
              display: "block",
              mx: "auto",
            }}
          />

          <Typography
            variant="h4"
            sx={{
              color: "#424242",
              fontSize: "2rem",
              mb: "2rem",
              mt: "1rem",
              fontWeight: 500,
              textAlign: "center",
            }}
          >
            Free equity delivery
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ color: "#545454", fontSize: "1.190rem", textAlign: "center" }}
          >
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </Typography>
        </Box>

        <Box sx={{ flex: 1, textAlign: "center" }}>
          <Box
            component="img"
            src={IntraPriceImg}
            alt="Intraday Trades Image"
            sx={{
              width: "auto",
              maxWidth: "250px",
              height: "auto",
              display: "block",
              mx: "auto",
            }}
          />
          <Typography
            variant="h4"
            sx={{
              color: "#424242",
              fontSize: "2rem",
              mb: "2rem",
              mt: "1rem",
              fontWeight: 500,
              textAlign: "center",
            }}
          >
            Intraday and F&O trades
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ color: "#545454", fontSize: "1.190rem", textAlign: "center" }}
          >
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </Typography>
        </Box>

        <Box sx={{ flex: 1, textAlign: "center" }}>
          <Box
            component="img"
            src={PricingImg}
            alt="Pricing Image"
            sx={{
              width: "auto",
              maxWidth: "250px",
              height: "auto",
              display: "block",
              mx: "auto",
            }}
          />
          <Typography
            variant="h4"
            sx={{
              color: "#424242",
              fontSize: "2rem",
              mb: "2rem",
              mt: "1rem",
              fontWeight: 500,
              textAlign: "center",
            }}
          >
            Free direct MF
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ color: "#545454", fontSize: "1.190rem", textAlign: "center" }}
          >
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </Typography>
        </Box>
      </Stack>
    </Container>
  );
}
