import { Container, Box, Typography, Stack, Link, Button } from "@mui/material";
import ZerodhaFundImg from "../../assets/zerodhaFundhouse.png";
import SensibullImg from "../../assets/sensibullLogo.svg";
import StreakImg from "../../assets/streakLogo.png";
import SmallCaseImg from "../../assets/smallcaseLogo.png";
import DittoImg from "../../assets/dittoLogo.png";
import TijoriImg from "../../assets/tijori.svg";
import { Link as RouterLink } from "react-router-dom";

export default function Universe() {
  return (
    <Container
      maxWidth="lg"
      disableGutters
      sx={{ py: { xs: 5, md: 8 }, px: "5px" }}
    >
      <Typography
        variant="h4"
        sx={{
          color: "#343333",
          textAlign: "center",
          mb: "1.5rem",
          fontSize: "1.8rem",
          fontWeight: 500,
        }}
      >
        The Zerodha Universe
      </Typography>
      <Typography
        variant="subtitle1"
        sx={{
          color: "#343333",
          textAlign: "center",
          mb: "5rem",
          fontSize: "1.2rem",
        }}
      >
        Extend your trading and investment experience even further with our
        partner platforms
      </Typography>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 4, md: 6 }}
        sx={{
          alignItems: "center",
        }}
      >
        <Box sx={{ flex: 3, textAlign: "center" }}>
          <Link
            underline="none"
            href="https://www.zerodhafundhouse.com/"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              display: "block",
              textAlign: "center",
              cursor: "pointer",
            }}
          >
            <Box
              component="img"
              src={ZerodhaFundImg}
              alt="Zerodha Fund House"
              sx={{
                width: "250px",
                height: "70px",
                maxWidth: "400px",
                display: "block",
                mx: "auto",
                mb: 2,
                cursor: "pointer",
                opacity: 1,
                transition: "opacity 0.2s ease",
                "&:hover": {
                  opacity: 0.75,
                },
              }}
            />
            <Typography
              sx={{
                maxWidth: "400px",
                mx: "auto",
                color: "#6d6d6d",
                fontSize: "0.85rem",
                lineHeight: 1.6,
                opacity: 0.8,
                fontWeight: 500,
              }}
            >
              Our asset management venture
              <br /> that is creating simple and transparent index <br />
              funds to help you save for your goals.
            </Typography>
          </Link>
        </Box>

        <Box sx={{ flex: 3, textAlign: "center" }}>
          <Link
            underline="none"
            href="https://sensibull.com/"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              display: "block",
              textAlign: "center",
              cursor: "pointer",
            }}
          >
            <Box
              component="img"
              src={SensibullImg}
              alt="SensiBull Image"
              sx={{
                width: "250px",
                height: "70px",
                maxWidth: "400px",
                display: "block",
                mx: "auto",
                mb: 2,
                cursor: "pointer",
                opacity: 1,
                transition: "opacity 0.2s ease",
                "&:hover": {
                  opacity: 0.75,
                },
              }}
            />
            <Typography
              sx={{
                maxWidth: "400px",
                mx: "auto",
                color: "#6d6d6d",
                fontSize: "0.85rem",
                lineHeight: 1.6,
                opacity: 0.8,
                fontWeight: 500,
              }}
            >
              Options trading platform that lets you <br /> create strategies,
              analyze positions, and examine <br />
              data points like open interest, FII/DII, and more.
            </Typography>
          </Link>
        </Box>

        <Box sx={{ flex: 3, textAlign: "center" }}>
          <Link
            underline="none"
            href="https://www.tijorifinance.com/"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              display: "block",
              textAlign: "center",
              cursor: "pointer",
            }}
          >
            <Box
              component="img"
              src={TijoriImg}
              alt="Tijori Image"
              sx={{
                width: "250px",
                height: "70px",
                maxWidth: "400px",
                display: "block",
                mx: "auto",
                mb: 2,
                cursor: "pointer",
                opacity: 1,
                transition: "opacity 0.2s ease",
                "&:hover": {
                  opacity: 0.75,
                },
              }}
            />
            <Typography
              sx={{
                maxWidth: "400px",
                mx: "auto",
                color: "#6d6d6d",
                fontSize: "0.85rem",
                lineHeight: 1.6,
                opacity: 0.8,
                fontWeight: 500,
              }}
            >
              Investment research platform
              <br /> that offers detailed insights on stocks,
              <br />
              sectors, supply chains, and more.
            </Typography>
          </Link>
        </Box>
      </Stack>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 4, md: 6 }}
        sx={{
          alignItems: "center",
          mt: "5rem",
        }}
      >
        <Box sx={{ flex: 3, textAlign: "center" }}>
          <Link
            underline="none"
            href="https://streak.tech/"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              display: "block",
              textAlign: "center",
              cursor: "pointer",
            }}
          >
            <Box
              component="img"
              src={StreakImg}
              alt="Streak Image"
              sx={{
                width: "200px",
                height: "70px",
                maxWidth: "400px",
                display: "block",
                mx: "auto",
                mb: 2,
                cursor: "pointer",
                opacity: 1,
                transition: "opacity 0.2s ease",
                "&:hover": {
                  opacity: 0.75,
                },
              }}
            />
            <Typography
              sx={{
                maxWidth: "400px",
                mx: "auto",
                color: "#6d6d6d",
                opacity: 0.8,
                fontSize: "0.85rem",
                lineHeight: 1.6,
                fontWeight: 500,
              }}
            >
              Systematic trading platform
              <br /> that allows you to create and backtest <br />
              strategies without coding.
            </Typography>
          </Link>
        </Box>

        <Box sx={{ flex: 3, textAlign: "center" }}>
          <Link
            underline="none"
            href="https://smallcase.zerodha.com/"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              display: "block",
              textAlign: "center",
              cursor: "pointer",
            }}
          >
            <Box
              component="img"
              src={SmallCaseImg}
              alt="SmallCase Image"
              sx={{
                width: "250px",
                height: "70px",
                maxWidth: "400px",
                display: "block",
                mx: "auto",
                mb: 2,
                cursor: "pointer",
                opacity: 1,
                transition: "opacity 0.2s ease",
                "&:hover": {
                  opacity: 0.75,
                },
              }}
            />
            <Typography
              sx={{
                maxWidth: "400px",
                mx: "auto",
                color: "#6d6d6d",
                fontSize: "0.85rem",
                lineHeight: 1.6,
                opacity: 0.8,
                fontWeight: 500,
              }}
            >
              Thematic investing platform <br /> that helps you invest in
              diversified <br />
              baskets of stocks on ETFs.
            </Typography>
          </Link>
        </Box>

        <Box sx={{ flex: 3, textAlign: "center" }}>
          <Link
            underline="none"
            href="https://joinditto.in/"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              display: "block",
              textAlign: "center",
              cursor: "pointer",
            }}
          >
            <Box
              component="img"
              src={DittoImg}
              alt="Ditto Image"
              sx={{
                width: "170px",
                height: "60px",
                maxWidth: "400px",
                display: "block",
                mx: "auto",
                mb: 2,
                cursor: "pointer",
                opacity: 1,
                transition: "opacity 0.2s ease",
                "&:hover": {
                  opacity: 0.75,
                },
              }}
            />
            <Typography
              sx={{
                maxWidth: "400px",
                mx: "auto",
                color: "#6d6d6d",
                fontSize: "0.85rem",
                opacity: 0.8,
                lineHeight: 1.6,
                fontWeight: 500,
              }}
            >
              Personalized advice on life
              <br /> and health insurance. No spam
              <br />
              and no mis-selling.
            </Typography>
          </Link>
        </Box>
      </Stack>

      <Button
        component={RouterLink}
        to="/signup"
        variant="contained"
        size="large"
        sx={{
          mt: "5rem",
          mb: "2rem",
          display: "flex",
          mx: "auto",
          textTransform: "none",
          fontSize: 24,
          padding: "6px 35px",
          width: "fit-content",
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
