import { Container, Typography } from "@mui/material";

export default function NotFound() {
  return (
    <section className="notfound">
      <Container
        maxWidth={false}
        disableGutters
        sx={{
          py: { xs: 5, md: 8 },
          px: "1.25rem",
          mt: "3rem",
          textAlign: "center",
        }}
      >
        <Typography
          variant="h2"
          sx={{
            color: "#343333",
            fontSize: "1.7rem",
            mb: "1.5rem",
            fontWeight: 500,
          }}
        >
          404 Page Not Found!
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            color: "#515050",
            fontSize: "1.190rem",
            mb: "1.5rem",
          }}
        >
          We couldn’t find the page you were looking for.
        </Typography>
      </Container>
    </section>
  );
}
