import { Container, Box, Typography, Link } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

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
          }}
        >
          Zerodha Products
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: "#424242",
            fontWeight: 400,
            textAlign: "center",
            fontSize: "1.5rem",
            mb: "1rem",
          }}
        >
          Sleek, modern, and intuitive trading platforms
        </Typography>
        <Typography
          variant="body1"
          sx={{ fontSize: "1.1rem", textAlign: "center", color: "#343333" }}
        >
          Check out our{" "}
          <Link
            underline="none"
            color="#387ed1"
            href="https://zerodha.com/investments/"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              "&:hover": { color: "#424242" },
              fontWeight: 500,
              display: "inline-flex",
              gap: 0.75,
              alignItems: "center",
            }}
          >
            investment offerings
            <ArrowForwardIcon sx={{ fontSize: "1.1rem" }} />
          </Link>
        </Typography>
      </Box>
    </Container>
  );
}
