import { Container, Typography, Box, Stack, Link } from "@mui/material";
import NithinImg from "../../assets/nithinKamath.jpg";

export default function Team() {
  return (
    <Container maxWidth="lg" sx={{ textAlign: "center", pt: "6rem" }}>
      <Box
        sx={{
          width: "100%",
          maxWidth: "800px",
          height: "auto",
          mx: "auto",
          display: "block",
          pb: { xs: 5, md: 8 },
          mt: "3rem",
        }}
      >
        <Typography
          component="h1"
          variant="h2"
          sx={{
            fontWeight: 500,
            fontSize: "1.7rem",
            textAlign: "center",
            textWrap: "balance",
            color: "#424242",
          }}
        >
          People
        </Typography>
      </Box>
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 3, md: 6 }}
        sx={{
          mb: "5rem",
          pt: { xs: 4, md: 7 },
          textAlign: "left",
        }}
      >
        <Box
          sx={{
            flex: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <Box
            component="img"
            src={NithinImg}
            alt="Nithin Image"
            sx={{
              width: "295px",
              height: "295px",
              objectFit: "cover",
              borderRadius: "50%",
            }}
          />
          <Typography
            variant="h6"
            sx={{ color: "#424242", mt: "1rem", mb: "1rem" }}
          >
            Nithin Kamath
          </Typography>
          <Typography variant="subtitle1" sx={{ color: "#515050" }}>
            Founder, CEO
          </Typography>
        </Box>
        <Box
          sx={{
            flex: 6,
            textAlign: "left",
          }}
        >
          <Typography
            variant="body1"
            sx={{ fontSize: "1.1rem", lineHeight: 1.8, color: "#343333" }}
          >
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.{" "}
            <br />
            <br />
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC). <br />
            <br />
            Playing basketball is his zen. <br />
            <br />
            Connect on{" "}
            <Link
              underline="none"
              color="#387ed1"
              href="https://nithinkamath.me/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ "&:hover": { color: "#424242" }, fontWeight: 500 }}
            >
              Homepage
            </Link>{" "}
            /{" "}
            <Link
              underline="none"
              color="#387ed1"
              href="https://tradingqna.com/u/nithin/summary"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ "&:hover": { color: "#424242" }, fontWeight: 500 }}
            >
              TradingQnA
            </Link>{" "}
            /{" "}
            <Link
              underline="none"
              color="#387ed1"
              href="https://x.com/Nithin0dha"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ "&:hover": { color: "#424242" }, fontWeight: 500 }}
            >
              Twitter
            </Link>
          </Typography>
        </Box>
      </Stack>
    </Container>
  );
}
