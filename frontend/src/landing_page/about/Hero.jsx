import { Container, Typography, Box, Stack, Link } from "@mui/material";

export default function Hero() {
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
          We pioneered the discount broking model in India. Now, we are breaking
          ground with our technology.
        </Typography>
      </Box>
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 3, md: 6 }}
        sx={{
          mt: "8rem",
          borderTop: "1px solid #eeeeee",
          pt: { xs: 4, md: 7 },
          textAlign: "left",
        }}
      >
        <Box
          sx={{
            flex: 5,
            textAlign: "left",
          }}
        >
          <Typography
            variant="body1"
            sx={{ fontSize: "1.1rem", lineHeight: 1.8, color: "#343333" }}
          >
            We kick-started operations on the 15th of August, 2010 with the goal
            of breaking all barriers that traders and investors face in India in
            terms of cost, support, and technology. We named the company
            Zerodha, a combination of Zero and "Rodha", the Sanskrit word for
            barrier. <br />
            <br />
            Today, our disruptive pricing models and in-house technology have
            made us the biggest stock broker in India. <br />
            <br />
            Over 1.8+ crore clients place billions of orders every year through
            our powerful ecosystem of investment platforms, contributing over
            15% of all Indian retail trading volumes.
          </Typography>
        </Box>
        <Box
          sx={{
            flex: 5,
            textAlign: "left",
          }}
        >
          <Typography
            variant="body1"
            sx={{ fontSize: "1.1rem", lineHeight: 1.8, color: "#343333" }}
          >
            In addition, we run a number of popular open online educational and
            community initiatives to empower retail traders and investors.
            <br />
            <br />
            <Link
              underline="none"
              color="#387ed1"
              href="https://rainmatter.com/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ "&:hover": { color: "#424242" }, fontWeight: 500 }}
            >
              Rainmatter
            </Link>
            , our fintech fund and incubator, has invested in several fintech
            startups with the goal of growing the Indian capital markets. <br />
            <br />
            And yet, we are always up to something new every day. Catch up on
            the latest updates on our{" "}
            <Link
              underline="none"
              color="#387ed1"
              href="https://zerodha.com/z-connect/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ "&:hover": { color: "#424242" }, fontWeight: 500 }}
            >
              blog
            </Link>{" "}
            or see what the media is{" "}
            <Link
              underline="none"
              color="#387ed1"
              href="https://zerodha.com/media"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ "&:hover": { color: "#424242" }, fontWeight: 500 }}
            >
              saying about us
            </Link>{" "}
            or learn more about our business and product{" "}
            <Link
              underline="none"
              color="#387ed1"
              href="https://zerodha.com/about/philosophy/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ "&:hover": { color: "#424242" }, fontWeight: 500 }}
            >
              philosophies
            </Link>
            .
          </Typography>
        </Box>
      </Stack>
    </Container>
  );
}
