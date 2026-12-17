import { Box, Container, Stack, Typography, Link } from "@mui/material";
import EcosystemImg from "../../assets/ecosystem.png";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const linkStyle = {
  color: "#387ed1",
  fontWeight: 500,
  fontSize: "1.1rem",
  "&:hover": { color: "#424242" },
  display: "inline-flex",
  alignItems: "center",
  gap: 0.75,
};

export default function Stats() {
  return (
    <section className="stats">
      <Container
        maxWidth={false}
        disableGutters
        sx={{ py: { xs: 5, md: 8 }, px: "1.25rem" }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 4, md: 6 }}
          sx={{ alignItems: "center" }}
        >
          <Box sx={{ flex: 5 }}>
            <Typography
              variant="h2"
              sx={{
                color: "#343333",
                fontSize: "1.7rem",
                mb: "2.5rem",
                fontWeight: 500,
              }}
            >
              Trust with confidence
            </Typography>
            <Typography
              variant="h5"
              sx={{ color: "#3e3d3d", mb: "0.7rem", fontWeight: 500 }}
            >
              Customer-first always
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{ color: "#515050", fontSize: "1.190rem", mb: "2rem" }}
            >
              That's why 1.8+ crore customers trust Zerodha with ~ ₹9 lakh
              crores of equity investments, making us India’s largest broker;
              contributing to 15% of daily retail exchange volumes in India.
            </Typography>

            <Typography
              variant="h5"
              sx={{ color: "#3e3d3d", mb: "0.7rem", fontWeight: 500 }}
            >
              No spam or gimmicks
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{ color: "#515050", fontSize: "1.190rem", mb: "2rem" }}
            >
              No gimmicks, spam, "gamification", or annoying push notifications.
              High quality apps that you use at your pace, the way you like. Our
              philosophies.
            </Typography>

            <Typography
              variant="h5"
              sx={{ color: "#3e3d3d", mb: "0.7rem", fontWeight: 500 }}
            >
              The Zerodha universe
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{ color: "#515050", fontSize: "1.190rem", mb: "2rem" }}
            >
              Not just an app, but a whole ecosystem. Our investments in 30+
              fintech startups offer you tailored services specific to your
              needs.
            </Typography>

            <Typography
              variant="h5"
              sx={{ color: "#3e3d3d", mb: "0.7rem", fontWeight: 500 }}
            >
              Do better with money
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{ color: "#515050", fontSize: "1.190rem", mb: "2rem" }}
            >
              With initiatives like Nudge and Kill Switch, we don't just
              facilitate transactions, but actively help you do better with your
              money.
            </Typography>
          </Box>
          <Stack
            sx={{ flex: 6, flexDirection: "column", alignItems: "center" }}
          >
            <Box
              component="img"
              src={EcosystemImg}
              alt="Ecosystem Image"
              sx={{
                textAlign: "center",
                width: "100%",
                maxWidth: "750px",
                height: "auto",
                mx: "auto",
                display: "block",
                mb: "1.5rem",
              }}
            />
            <Stack
              direction="row"
              spacing={4}
              sx={{ justifyContent: "center" }}
            >
              <Link underline="none" color="#387ed1" href="#" sx={linkStyle}>
                Explore our products
                <ArrowForwardIcon sx={{ fontSize: "1.1rem" }} />
              </Link>
              <Link underline="none" color="#387ed1" href="#" sx={linkStyle}>
                Try Kite demo <ArrowForwardIcon sx={{ fontSize: "1.1rem" }} />
              </Link>
            </Stack>
          </Stack>
        </Stack>
      </Container>
    </section>
  );
}
