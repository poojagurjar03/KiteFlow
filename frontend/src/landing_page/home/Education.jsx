import { Box, Container, Stack, Typography, Link } from "@mui/material";
import EducationImg from "../../assets/education.svg";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const linkStyle = {
  color: "#387ed1",
  fontWeight: 500,
  fontSize: "1.1rem",
  "&:hover": { color: "#424242" },
  display: "flex",
  gap: 0.75,
  alignItems: "center",
};

export default function Education() {
  return (
    <Container
      maxWidth={false}
      disableGutters
      sx={{ py: { xs: 5, md: 8 }, px: "5px" }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 4, md: 6 }}
        sx={{
          alignItems: "center",
        }}
      >
        <Box sx={{ flex: 5, textAlign: "center" }}>
          <Box
            component="img"
            src={EducationImg}
            alt="Education Image"
            sx={{
              textAlign: "center",
              width: "100%",
              maxWidth: "540px",
              height: "auto",
              display: "block",
              ml: "1rem",
            }}
          />
        </Box>
        <Box
          sx={{
            flex: 5,
            pr: "1rem",
          }}
        >
          <Typography
            variant="h4"
            sx={{
              color: "#343333",
              fontSize: "1.7rem",
              mb: "2.5rem",
              fontWeight: 500,
              textAlign: "left",
            }}
          >
            Free and open market education
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ color: "#515050", fontSize: "1.190rem", mb: "2rem" }}
          >
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </Typography>
          <Link
            underline="none"
            color="#387ed1"
            href="https://zerodha.com/varsity/"
            target="_blank"
            rel="noopener noreferrer"
            sx={{ ...linkStyle, mb: "2rem" }}
          >
            Varsity
            <ArrowForwardIcon sx={{ fontSize: "1.1rem" }} />
          </Link>
          <Typography
            variant="subtitle1"
            sx={{ color: "#515050", fontSize: "1.190rem", mb: "2rem" }}
          >
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </Typography>
          <Link
            underline="none"
            color="#387ed1"
            href="https://tradingqna.com/"
            target="_blank"
            rel="noopener noreferrer"
            sx={linkStyle}
          >
            TradingQ&A
            <ArrowForwardIcon sx={{ fontSize: "1.1rem" }} />
          </Link>
        </Box>
      </Stack>
    </Container>
  );
}
