import { useState } from "react";
import axios from "axios";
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
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3002";
  const DASHBOARD_URL =
    import.meta.env.VITE_DASHBOARD_URL || "http://localhost:5174";

  const [isLogin, setIsLogin] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const endpoint = isLogin ? "/login" : "/signup";
      const payload = isLogin ? { email, password } : { name, email, password };

      const res = await axios.post(`${API_URL}${endpoint}`, payload);
      const { token, user } = res.data;

      window.location.href = `${DASHBOARD_URL}/?token=${encodeURIComponent(token)}&name=${encodeURIComponent(user.name)}`;
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    }
  };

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
          component="form"
          onSubmit={handleSubmit}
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
              mb: "0.5rem",
            }}
          >
            {isLogin ? "Login to Kite" : "Signup now"}
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              color: "#424242",
              textAlign: "left",
              fontWeight: 400,
              opacity: 0.7,
              fontSize: "1.1rem",
              mb: "1.5rem",
            }}
          >
            {isLogin
              ? "Enter your email and password to continue"
              : "Or track your existing application"}
          </Typography>

          <Stack spacing={2}>
            {!isLogin && (
              <TextField
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                fullWidth
              />
            )}
            <TextField
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              fullWidth
            />
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              fullWidth
            />
          </Stack>

          {error && (
            <Typography variant="body2" sx={{ color: "#DF514C", mt: 1.5 }}>
              {error}
            </Typography>
          )}

          <Button
            type="submit"
            variant="contained"
            size="large"
            sx={{
              mt: "1.5rem",
              textTransform: "none",
              fontSize: 20,
              padding: "8px 35px",
              "&:hover": {
                backgroundColor: "#000000",
              },
              fontWeight: 500,
              width: "300px",
            }}
          >
            {isLogin ? "Login" : "Sign Up"}
          </Button>

          <Typography variant="body2" sx={{ mt: "1.5rem", color: "#424242" }}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <Link
              component="button"
              type="button"
              underline="none"
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
              }}
              sx={{ color: "#387ed1", fontWeight: 500 }}
            >
              {isLogin ? "Sign up here" : "Login here"}
            </Link>
          </Typography>

          <Typography
            variant="body2"
            sx={{ mt: "1.5rem", color: "#424242", opacity: 0.9 }}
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
            href="https://support.zerodha.com/category/your-zerodha-account/transfer-of-shares-and-conversion-of-shares/transfer-securities/articles/how-do-i-transfer-shares-from-another-demat-account-to-my-zerodha-demat"
            target="_blank"
            rel="noopener noreferrer"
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
