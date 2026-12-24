import { Container, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function OpenAccount() {
  return (
    <section className="openAccount">
      <Container
        maxWidth={false}
        disableGutters
        sx={{
          py: { xs: 5, md: 8 },
          px: "1.25rem",
          mt: "3rem",
          textAlign: "center",
        }}
      >
        <Typography
          variant="h2"
          sx={{
            color: "#343333",
            fontSize: "1.7rem",
            mb: "1.5rem",
            fontWeight: 500,
          }}
        >
          Open a Zerodha account
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            color: "#515050",
            fontSize: "1.190rem",
            mb: "1.5rem",
          }}
        >
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
          F&O trades.
        </Typography>

        <Button
          component={Link}
          to="/signup"
          variant="contained"
          size="large"
          sx={{
            mt: "1rem",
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
    </section>
  );
}
