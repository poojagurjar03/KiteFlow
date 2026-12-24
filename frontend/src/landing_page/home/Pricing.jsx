import { Box, Container, Stack, Typography, Link } from "@mui/material";
import KiteConnectImg from "../../assets/kiteConnect.svg";
import BannerImg from "../../assets/bannerImage.svg";
import Pricing0Img from "../../assets/pricing0.svg";
import PricingEquityImg from "../../assets/pricing0.svg";
import IntradayTradesImg from "../../assets/intradayTrades.svg";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Link as RouterLink } from "react-router-dom";

export default function Pricing() {
  return (
    <>
      <Container
        maxWidth={false}
        disableGutters
        sx={{
          py: { xs: 3, md: 4 },
          px: "1.25rem",
          backgroundColor: "#edf6ff",
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={4}
          sx={{
            width: "100%",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Box
            component="img"
            src={KiteConnectImg}
            alt="KiteConnect Image"
            sx={{ flex: 1 }}
          />

          <Typography variant="body1" sx={{ flex: 8 }}>
            Need more? Build your own trading and investing experience with Kite
            Connect, simple HTTP APIs to place orders, stream market data,
            manage your account, and more.
            <Link
              href="https://kite.trade/"
              target="_blank"
              rel="noopener noreferrer"
              underline="none"
              color="#387ed1"
              sx={{
                color: "#387ed1",
                fontWeight: 500,
                fontSize: "1rem",
                "&:hover": { color: "#424242" },
                display: "inline-flex",
                alignItems: "center",
                gap: 0.75,
                ml: "5px",
              }}
            >
              Explore
              <ArrowForwardIcon sx={{ fontSize: "1rem" }} />
            </Link>
          </Typography>

          <Box
            component="img"
            src={BannerImg}
            alt="Banner Image"
            sx={{ flex: 1 }}
          />
        </Stack>
      </Container>

      <Container
        maxWidth={false}
        disableGutters
        sx={{
          py: { xs: 3, md: 4 },
          px: "1.25rem",
          mt: "4rem",
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 4, md: 6 }}
          sx={{ alignItems: "center" }}
        >
          <Box sx={{ flex: 4 }}>
            <Typography
              variant="h5"
              sx={{ color: "#3e3d3d", mb: "0.7rem", fontWeight: 500 }}
            >
              Unbeatable pricing
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{ color: "#515050", fontSize: "1.190rem", mb: "2rem" }}
            >
              We pioneered the concept of discount broking and price
              transparency in India. Flat fees and no hidden charges.
            </Typography>
            <Link
              underline="none"
              color="#387ed1"
              component={RouterLink}
              to="/pricing"
              sx={{
                color: "#387ed1",
                fontWeight: 500,
                fontSize: "1rem",
                "&:hover": { color: "#424242" },
                display: "inline-flex",
                alignItems: "center",
                gap: 0.75,

                fontSize: "1.190rem",
              }}
            >
              See pricing
              <ArrowForwardIcon sx={{ fontSize: "1.190rem" }} />
            </Link>
          </Box>
          <Stack sx={{ flex: 6, flexDirection: "row", alignItems: "center" }}>
            <Box
              component="img"
              src={Pricing0Img}
              alt=" Pricing0 Image"
              sx={{ width: "120px", height: "100px" }}
            />
            <Typography variant="body2">Free account opening</Typography>
            <Box
              component="img"
              src={PricingEquityImg}
              alt="PricingEquity Image"
              sx={{ width: "120px", height: "100px" }}
            />
            <Typography variant="body2">
              Free equity delivery and direct mutual funds
            </Typography>
            <Box
              component="img"
              src={IntradayTradesImg}
              alt="IntradayTrades Image"
              sx={{ width: "120px", height: "100px" }}
            />
            <Typography variant="body2">Intraday and F&O</Typography>
          </Stack>
        </Stack>
      </Container>
    </>
  );
}
