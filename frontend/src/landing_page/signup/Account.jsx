import { Box, Container, Stack, Typography } from "@mui/material";
import StepsImg from "../../assets/steps.svg";
import DematImg from "../../assets/demat.svg";

const steps = [
  { number: "01", label: "Enter the requested details" },
  { number: "02", label: "Complete e-sign & verification" },
  { number: "03", label: "Start investing!" },
];

export default function Account() {
  return (
    <Container maxWidth="lg" disableGutters>
      <Container
        maxWidth={false}
        sx={{ backgroundColor: "#fafafa", py: { xs: 5, md: 6 } }}
      >
        <Typography
          variant="h4"
          sx={{
            fontSize: "1.8rem",
            color: "#424242",
            textAlign: "center",
            fontWeight: 500,
            mb: "5rem",
            mt: "4rem",
          }}
        >
          Steps to open a demat account with Zerodha
        </Typography>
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
              src={StepsImg}
              alt="Steps Image"
              sx={{
                width: "100%",
                maxWidth: "500px",
                height: "auto",
                display: "block",
              }}
            />
          </Box>
          <Box
            sx={{
              flex: 4,
              width: "100%",
              px: { xs: 2, md: 4 },
            }}
          >
            <Stack spacing={2.5}>
              {steps.map((step, index) => (
                <Stack
                  key={step.number}
                  direction="row"
                  spacing={2.5}
                  sx={{
                    alignItems: "center",
                    pb: 2,
                    borderBottom:
                      index !== steps.length - 1 ? "1px solid #e0e0e0" : "none",
                  }}
                >
                  <Box
                    sx={{
                      width: "34px",
                      height: "34px",
                      borderRadius: "50%",
                      border: "1px solid #d0d0d0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      color: "#666666",
                      fontSize: "0.95rem",
                      fontWeight: 500,
                    }}
                  >
                    {step.number}
                  </Box>

                  <Typography
                    sx={{
                      fontSize: "1.4rem",
                      fontWeight: 500,
                      color: "#424242",
                    }}
                  >
                    {step.label}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Box>
        </Stack>
      </Container>

      <Stack
        direction={{ xs: "column", md: "row" }}
        sx={{ alignItems: "center", mt: "6rem", mb: "6rem" }}
      >
        {" "}
        <Stack>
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
              src={DematImg}
              alt="Demat Image"
              sx={{
                width: "100%",
                maxWidth: "500px",
                height: "auto",
                display: "block",
              }}
            />
          </Box>
          <Typography
            variant="h4"
            sx={{
              color: "#424242",
              fontWeight: 500,
              fontSize: "1.8rem",
              mb: "1.5rem",
              mt: "3rem",
            }}
          >
            Benefits of opening a Zerodha demat <br />
            account
          </Typography>
        </Stack>
        <Box
          sx={{
            flex: 4,
            width: "100%",
            px: { xs: 2, md: 4 },
            ml: "7rem",
          }}
        >
          <Typography
            variant="h5"
            sx={{
              color: "#424242",
              fontWeight: 500,
              fontSize: "1.5rem",
              mb: "1.5rem",
            }}
          >
            Unbeatable pricing
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              color: "#424242",
              fontSize: "1.2rem",
              mb: "2.5rem",
              opacity: 0.8,
            }}
          >
            Zero charges for equity & mutual fund investments. Flat ₹20 fees for
            intraday and F&O trades.
          </Typography>
          <Typography
            variant="h5"
            sx={{
              color: "#424242",
              fontWeight: 500,
              fontSize: "1.5rem",
              mb: "1.5rem",
            }}
          >
            Best investing experience
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              color: "#424242",
              fontSize: "1.2rem",
              mb: "2.5rem",
              opacity: 0.8,
            }}
          >
            Simple and intuitive trading platform with an easy-to-understand
            user interface.
          </Typography>
          <Typography
            variant="h5"
            sx={{
              color: "#424242",
              fontWeight: 500,
              fontSize: "1.5rem",
              mb: "1.5rem",
            }}
          >
            No spam or gimmicks
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              color: "#424242",
              fontSize: "1.2rem",
              mb: "2.5rem",
              opacity: 0.8,
            }}
          >
            Committed to transparency — no gimmicks, spam, "gamification", or
            intrusive push notifications.
          </Typography>
          <Typography
            variant="h5"
            sx={{
              color: "#424242",
              fontWeight: 500,
              fontSize: "1.5rem",
              mb: "1.5rem",
            }}
          >
            The Zerodha universe
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              color: "#424242",
              fontSize: "1.2rem",
              mb: "2.5rem",
              opacity: 0.8,
            }}
          >
            More than just an app — gain free access to the entire ecosystem of
            our partner products.
          </Typography>
        </Box>
      </Stack>
    </Container>
  );
}
