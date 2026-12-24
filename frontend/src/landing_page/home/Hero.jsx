import { Box, Container, Typography, Button } from "@mui/material";
import HeroImage from "../../assets/homeHero.png";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <Container maxWidth="lg" sx={{ textAlign: "center", mt: "3rem" }}>
      <Box
        component="img"
        src={HeroImage}
        alt="Hero Image"
        sx={{
          width: "100%",
          maxWidth: "600px",
          height: "auto",
          mx: "auto",
          display: "block",
          mb: "4rem",
        }}
      />
      <Typography
        component="h1"
        variant="h4"
        sx={{ mb: "1rem", fontWeight: 500 }}
      >
        Invest in everything
      </Typography>
      <Typography
        variant="subtitle1"
        sx={{ color: "#424242", fontSize: "1.25rem" }}
      >
        Online platform to invest in stocks, IPOs, derivatives, mutual funds,
        ETFs, bonds, and more.
      </Typography>
      <Button
        component={Link}
        to="/signup"
        variant="contained"
        size="large"
        sx={{
          mt: "2rem",
          textTransform: "none",
          fontSize: 24,
          padding: "6px 35px",
          "&:hover": {
            backgroundColor: "#000000",
          },
          fontWeight: 500,
        }}
      >
        Sign up for free
      </Button>
    </Container>
  );
}
