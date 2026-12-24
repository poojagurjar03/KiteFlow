import { Box, Button, Container, Stack, Typography } from "@mui/material";
import FutureOptionsImg from "../../assets/futureOptions.svg";
import IpoImg from "../../assets/ipo.svg";
import MutualFundsImg from "../../assets/mutualFunds.svg";
import StocksImg from "../../assets/stocks.svg";

export default function Investments() {
  return (
    <Container maxWidth="lg" disableGutters sx={{ py: { xs: 5, md: 8 } }}>
      <Typography
        variant="h4"
        sx={{
          fontSize: "1.8rem",
          color: "#424242",
          textAlign: "center",
          fontWeight: 500,
          mb: "5rem",
        }}
      >
        Investment options with Zerodha demat account
      </Typography>
      <Stack
        direction={{ xs: "column", md: "row" }}
        sx={{ alignItems: "center" }}
      >
        <Box
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            gap: 3,
          }}
        >
          <Box
            component="img"
            src={StocksImg}
            alt="Stocks Image"
            sx={{
              width: "150px",
              height: "auto",
              display: "block",
              flexShrink: 0,
              ml: "2rem",
            }}
          />
          <Box>
            <Typography
              variant="h4"
              sx={{
                fontSize: "1.5rem",
                color: "#424242",
                fontWeight: 500,
                mb: " 0.5rem",
              }}
            >
              Stocks
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontSize: "1.2rem",
                color: "#424242",
                opacity: 0.9,
              }}
            >
              Invest in all exchange-listed <br />
              securities
            </Typography>
          </Box>
        </Box>
        <Box sx={{ flex: 1, display: "flex", alignItems: "center", gap: 3 }}>
          <Box
            component="img"
            src={MutualFundsImg}
            alt="Mutual Funds Image"
            sx={{
              width: "150px",
              height: "auto",
              display: "block",
              flexShrink: 0,
              ml: "2rem",
            }}
          />
          <Box>
            <Typography
              variant="h4"
              sx={{
                fontSize: "1.5rem",
                color: "#424242",
                fontWeight: 500,
                mb: " 0.5rem",
              }}
            >
              Mutual funds
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontSize: "1.2rem",
                color: "#424242",
                opacity: 0.9,
              }}
            >
              Invest in commission-free direct <br />
              mutual funds
            </Typography>
          </Box>
        </Box>
      </Stack>
      <Stack
        direction={{ xs: "column", md: "row" }}
        sx={{ alignItems: "center", mt: "4rem", mb: "4rem" }}
      >
        <Box
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            gap: 3,
          }}
        >
          <Box
            component="img"
            src={IpoImg}
            alt="IPO Image"
            sx={{
              width: "150px",
              height: "auto",
              display: "block",
              flexShrink: 0,
              ml: "2rem",
            }}
          />
          <Box>
            <Typography
              variant="h4"
              sx={{
                fontSize: "1.5rem",
                color: "#424242",
                fontWeight: 500,
                mb: " 0.5rem",
              }}
            >
              IPO
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontSize: "1.2rem",
                color: "#424242",
                opacity: 0.9,
              }}
            >
              Apply to the latest IPOs instantly <br />
              via UPI
            </Typography>
          </Box>
        </Box>
        <Box sx={{ flex: 1, display: "flex", alignItems: "center", gap: 3 }}>
          <Box
            component="img"
            src={FutureOptionsImg}
            alt="Future Options Image"
            sx={{
              width: "150px",
              height: "auto",
              display: "block",
              flexShrink: 0,
              ml: "2rem",
            }}
          />
          <Box>
            <Typography
              variant="h4"
              sx={{
                fontSize: "1.5rem",
                color: "#424242",
                fontWeight: 500,
                mb: " 0.5rem",
              }}
            >
              Futures & options
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontSize: "1.2rem",
                color: "#424242",
                opacity: 0.9,
              }}
            >
              Hedge and mitigate market risk <br />
              through simplified F&O trading
            </Typography>
          </Box>
        </Box>
      </Stack>
      <Button
        href="https://zerodha.com/investments/"
        target="_blank"
        rel="noopener noreferrer"
        variant="contained"
        sx={{
          mt: "2rem",
          textTransform: "none",
          fontSize: 24,
          padding: "6px 35px",
          "&:hover": {
            backgroundColor: "#000000",
          },
          fontWeight: 500,
          display: "block",
          width: "fit-content",
          mx: "auto",
          mb: "3rem",
        }}
      >
        Explore Investments
      </Button>
    </Container>
  );
}
