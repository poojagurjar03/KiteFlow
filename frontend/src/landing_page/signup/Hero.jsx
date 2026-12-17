import {
  Container,
  Box,
  Typography,
  Link,
  Stack,
  TextField,
  InputAdornment,
  Button,
} from "@mui/material";
import SignupImg from "../../assets/signup.svg";

export default function Hero() {
  return (
    <Container maxWidth={false} disableGutters sx={{ py: { xs: 5, md: 8 } }}>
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
            mt: "3rem",
            fontWeight: 500,
            fontSize: "2rem",
            textAlign: "center",
            color: "#424242",
            mb: "1rem",
          }}
        >
          Open a free demat and trading account online
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: "#424242",
            fontWeight: 400,
            textAlign: "center",
            fontSize: "1.5rem",
            mb: "1rem",
            opacity: 0.7,
          }}
        >
          Start investing brokerage free and join a community of 1.8+ crore
          investors and traders
        </Typography>
      </Box>
      <Stack
        direction={{ xs: "column", md: "row" }}
        sx={{ alignItems: "center" }}
      >
        <Box
          sx={{
            flex: 5,
            display: "flex",
            justifyContent: "center",
            ml: "5rem",
          }}
        >
          <Box
            component="img"
            src={SignupImg}
            alt="Signup Image"
            sx={{
              width: "100%",
              maxWidth: "600px",
              height: "auto",
              display: "block",
            }}
          />
        </Box>
        <Box
          sx={{
            flex: 4,
            ml: "5rem",
            display: "flex",
            justifyContent: "flex-end",
            flexDirection: "column",
            mr: "5rem",
          }}
        >
          <Typography
            variant="h4"
            sx={{
              color: "#424242",
              textAlign: "left",
              fontWeight: 500,
              mb: "1rem",
            }}
          >
            Signup now
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              color: "#424242",
              textAlign: "left",
              fontWeight: 400,
              opacity: 0.7,
              fontSize: "1.2rem",
              mb: "1rem",
            }}
          >
            Or track your existing application
          </Typography>
          <TextField
            placeholder="Enter your mobile number"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment
                    position="start"
                    sx={{
                      borderRight: "1px solid #dbdbdb",
                      pr: 1.5,
                      mr: 1.5,
                      height: "100%",
                    }}
                  >
                    🇮🇳 +91
                  </InputAdornment>
                ),
              },
            }}
          />
          <Button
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
              width: "300px",
            }}
          >
            Get OTP
          </Button>
          <Typography
            variant="body2"
            sx={{ mt: "2.5rem", color: "#424242", opacity: 0.9 }}
          >
            By proceeding, you agree to the Zerodha{" "}
            <Link
              href="#"
              underline="none"
              sx={{ color: "#387ed1", fontWeight: 500 }}
            >
              terms
            </Link>{" "}
            &{" "}
            <Link
              href="#"
              underline="none"
              sx={{ color: "#387ed1", fontWeight: 500 }}
            >
              privacy policy
            </Link>
          </Typography>
          <Typography variant="body2" sx={{ mt: "2.5rem", color: "#424242" }}>
            Looking to open NRI account?{" "}
            <Link
              href="#"
              underline="none"
              sx={{ color: "#387ed1", fontWeight: 500 }}
            >
              Click here
            </Link>
          </Typography>
        </Box>
      </Stack>

      <Box
        sx={{
          display: "block",
          pb: { xs: 5, md: 8 },
        }}
      >
        <Typography
          component="h1"
          variant="h4"
          sx={{
            mt: "6rem",
            fontWeight: 500,
            fontSize: "1.7rem",
            textAlign: "center",
            color: "#424242",
            mb: "1rem",
          }}
        >
          Already have a demat account?
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: "#424242",
            fontWeight: 400,
            textAlign: "center",
            fontSize: "1.2rem",
            opacity: 0.9,
          }}
        >
          Move your holdings to Zerodha and we'll cover your transfer costs, up
          to ₹500,{" "}
          <Link
            href="#"
            underline="none"
            sx={{ color: "#387ed1", fontWeight: 500 }}
          >
            learn more
          </Link>
          .
        </Typography>
      </Box>
    </Container>
  );
}
