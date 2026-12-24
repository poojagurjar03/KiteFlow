import { Container, Box, Typography, Link, Stack } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import KiteImg from "../../assets/kite.png";
import CoinImg from "../../assets/coin.png";
import ConsoleImg from "../../assets/console.png";
import KiteConnectImg from "../../assets/kiteCon.svg";
import VarsityProductImg from "../../assets/varsityProducts.svg";
import AppStoreImg from "../../assets/appstoreBadge.svg";
import GooglePlayImg from "../../assets/googlePlayBadge.svg";

const linkStyle = {
  color: "#387ed1",
  fontWeight: 500,
  fontSize: "1.1rem",
  "&:hover": { color: "#424242" },
  display: "inline-flex",
  alignItems: "center",
  gap: 0.75,
};

const logoLinkStyle = {
  display: "block",
  width: "fit-content",
  mx: "auto",
  opacity: 1,
  transition: "opacity 0.2s ease",
  "&:hover": {
    opacity: 0.75,
  },
};

export default function Products() {
  const DASHBOARD_URL =
    import.meta.env.VITE_DASHBOARD_URL || "http://localhost:5174";
  return (
    <Container
      maxWidth={false}
      disableGutters
      sx={{ py: { xs: 5, md: 8 }, px: "5px", mt: "6.5rem" }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 4, md: 6 }}
        sx={{
          alignItems: "center",
          mb: "8rem",
        }}
      >
        <Box sx={{ flex: 6 }}>
          <Link
            href="https://zerodha.com/products/kite"
            target="_blank"
            rel="noopener noreferrer"
            sx={{ ...logoLinkStyle, ml: "2rem" }}
          >
            <Box
              component="img"
              src={KiteImg}
              alt="Kite Image"
              sx={{
                width: "100%",
                maxWidth: "700px",
                height: "550px",
                display: "block",
              }}
            />
          </Link>
        </Box>

        <Box
          sx={{
            flex: 3,
            pr: "1rem",
            width: "100%",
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
            Kite
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ color: "#424242", fontSize: "1.190rem", mb: "2rem" }}
          >
            Our ultra-fast flagship trading platform with streaming market data,
            advanced charts, an elegant UI, and more. Enjoy the Kite experience
            seamlessly on your Android and iOS devices.
          </Typography>
          <Stack direction="row" spacing={10} useFlexGap>
            <Link
              underline="none"
              color="#387ed1"
              href={DASHBOARD_URL}
              target="_blank"
              rel="noopener noreferrer"
              sx={linkStyle}
            >
              Try demo
              <ArrowForwardIcon sx={{ fontSize: "1.1rem" }} />
            </Link>
            <Link
              underline="none"
              color="#387ed1"
              href="https://zerodha.com/products/kite"
              target="_blank"
              rel="noopener noreferrer"
              sx={linkStyle}
            >
              Learn more
              <ArrowForwardIcon sx={{ fontSize: "1.1rem" }} />
            </Link>
          </Stack>
          <Box
            sx={{
              mt: "1.5rem",
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <a
              className="playStoreImg"
              href="https://play.google.com/store/apps/details?id=com.zerodha.kite3"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={GooglePlayImg}
                alt="PlayStore Image"
                style={{
                  width: "190px",
                  height: "auto",
                  display: "block",
                }}
              />
            </a>
            <a
              className="appStoreImg"
              href="https://apps.apple.com/in/app/kite-zerodha/id1449453802"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={AppStoreImg}
                alt="AppStore Image"
                style={{
                  width: "175px",
                  height: "auto",
                  display: "block",
                }}
              />
            </a>
          </Box>
        </Box>
      </Stack>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 4, md: 6 }}
        sx={{
          alignItems: "center",
          mb: "8rem",
        }}
      >
        <Box
          sx={{
            flex: 3,
            width: "100%",
            pl: "2px",
          }}
        >
          <Typography
            variant="h4"
            sx={{
              color: "#343333",
              fontSize: "1.7rem",
              mb: "1rem",
              fontWeight: 500,
              textAlign: "left",
            }}
          >
            Console
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ color: "#424242", fontSize: "1.190rem", mb: "2rem" }}
          >
            The central dashboard for your Zerodha account. Gain insights into
            your trades and investments with in-depth reports and
            visualisations.
          </Typography>
          <Link
            underline="none"
            color="#387ed1"
            href="https://zerodha.com/products/console"
            target="_blank"
            rel="noopener noreferrer"
            sx={linkStyle}
          >
            Learn more
            <ArrowForwardIcon sx={{ fontSize: "1.1rem" }} />
          </Link>
        </Box>
        <Box sx={{ flex: 6 }}>
          <Link
            href="https://zerodha.com/products/console"
            target="_blank"
            rel="noopener noreferrer"
            sx={{ ...logoLinkStyle, mr: "1rem" }}
          >
            <Box
              component="img"
              src={ConsoleImg}
              alt="Console Image"
              sx={{
                width: "100%",
                maxWidth: "750px",
                height: "auto",
                display: "block",
                mr: "1rem",
                ml: "auto",
              }}
            />
          </Link>
        </Box>
      </Stack>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 4, md: 6 }}
        sx={{
          alignItems: "center",
          mb: "10rem",
        }}
      >
        <Box sx={{ flex: 6 }}>
          <Link
            href="https://coin.zerodha.com/"
            target="_blank"
            rel="noopener noreferrer"
            sx={{ ...logoLinkStyle, mx: 0 }}
          >
            <Box
              component="img"
              src={CoinImg}
              alt="Coin Image"
              sx={{
                width: "100%",
                maxWidth: "700px",
                height: "auto",
                display: "block",
                ml: "2rem",
              }}
            />
          </Link>
        </Box>
        <Box
          sx={{
            flex: 3,
            pr: "1rem",
            width: "100%",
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
            Coin
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ color: "#424242", fontSize: "1.190rem", mb: "2rem" }}
          >
            Buy direct mutual funds online, commission-free, delivered directly
            to your Demat account. Enjoy the investment experience on your
            Android and iOS devices.
          </Typography>
          <Link
            underline="none"
            color="#387ed1"
            href="https://coin.zerodha.com/"
            target="_blank"
            rel="noopener noreferrer"
            sx={linkStyle}
          >
            Coin
            <ArrowForwardIcon sx={{ fontSize: "1.1rem" }} />
          </Link>
          <Box
            sx={{
              mt: "1.5rem",
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <a
              className="playStoreImg"
              href="https://play.google.com/store/apps/details?id=com.zerodha.coin"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={GooglePlayImg}
                alt="PlayStore Image"
                style={{
                  width: "190px",
                  height: "auto",
                  display: "block",
                }}
              />
            </a>
            <a
              className="appStoreImg"
              href="https://apps.apple.com/in/app/coin-by-zerodha/id1392892554"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={AppStoreImg}
                alt="AppStore Image"
                style={{
                  width: "175px",
                  height: "auto",
                  display: "block",
                }}
              />
            </a>
          </Box>
        </Box>
      </Stack>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 4, md: 6 }}
        sx={{
          alignItems: "center",
          mb: "10rem",
        }}
      >
        <Box
          sx={{
            flex: 3,
            width: "100%",
            pl: "2px",
          }}
        >
          <Typography
            variant="h4"
            sx={{
              color: "#343333",
              fontSize: "1.7rem",
              mb: "1rem",
              fontWeight: 500,
              textAlign: "left",
            }}
          >
            Kite Connect API
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ color: "#424242", fontSize: "1.190rem", mb: "2rem" }}
          >
            Build powerful trading platforms and experiences with our super
            simple HTTP/JSON APIs. If you are a startup, build your investment
            app and showcase it to our clientbase.
          </Typography>
          <Link
            underline="none"
            color="#387ed1"
            href="https://kite.trade/"
            target="_blank"
            rel="noopener noreferrer"
            sx={linkStyle}
          >
            Kite Connect
            <ArrowForwardIcon sx={{ fontSize: "1.1rem" }} />
          </Link>
        </Box>
        <Box sx={{ flex: 6 }}>
          <Link
            href="https://zerodha.com/products/api/"
            target="_blank"
            rel="noopener noreferrer"
            sx={{ ...logoLinkStyle, ml: "auto" }}
          >
            <Box
              component="img"
              src={KiteConnectImg}
              alt="Kite Connect Image"
              sx={{
                width: "100%",
                maxWidth: "750px",
                height: "auto",
                display: "block",
                mr: "1rem",
                ml: "auto",
              }}
            />
          </Link>
        </Box>
      </Stack>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 4, md: 6 }}
        sx={{
          alignItems: "center",
          mb: "8rem",
        }}
      >
        <Box sx={{ flex: 6 }}>
          <Link
            href="https://play.google.com/store/apps/details?id=com.zerodha.varsity"
            target="_blank"
            rel="noopener noreferrer"
            sx={logoLinkStyle}
          >
            <Box
              component="img"
              src={VarsityProductImg}
              alt="Varsity Product Image"
              sx={{
                width: "100%",
                maxWidth: "700px",
                height: "500px",
                display: "block",
                ml: "2rem",
              }}
            />
          </Link>
        </Box>
        <Box
          sx={{
            flex: 3,
            pr: "1rem",
            width: "100%",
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
            Varsity mobile
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ color: "#424242", fontSize: "1.190rem", mb: "2rem" }}
          >
            An easy to grasp, collection of stock market lessons with in-depth
            coverage and illustrations. Content is broken down into bite-size
            cards to help you learn on the go.
          </Typography>
          <Box
            sx={{
              mt: "1.5rem",
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <a
              className="playStoreImg"
              href="https://play.google.com/store/apps/details?id=com.zerodha.varsity"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={GooglePlayImg}
                alt="PlayStore Image"
                style={{
                  width: "190px",
                  height: "auto",
                  display: "block",
                }}
              />
            </a>
            <a
              className="appStoreImg"
              href="https://apps.apple.com/in/app/zerodha-varsity/id1474610753"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={AppStoreImg}
                alt="AppStore Image"
                style={{
                  width: "175px",
                  height: "auto",
                  display: "block",
                }}
              />
            </a>
          </Box>
        </Box>
      </Stack>

      <Typography
        variant="h5"
        sx={{ color: "#343333", textAlign: "center", mb: "4rem" }}
      >
        Want to know more about our technology stack? Check out the{" "}
        <Link
          underline="none"
          color="#387ed1"
          href="https://zerodha.tech/"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ ...linkStyle, fontSize: "1.5rem" }}
        >
          Zerodha.tech
        </Link>{" "}
        blog.
      </Typography>
    </Container>
  );
}
