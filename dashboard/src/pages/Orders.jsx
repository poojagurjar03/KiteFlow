import { Container, Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";

export default function Orders() {
  return (
    <Container
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "65vh",
        textAlign: "center",
      }}
    >
      <MenuBookOutlinedIcon
        sx={{ fontSize: "4.5rem", color: "#d4d4d4", mb: 2 }}
      />

      <Typography
        variant="body1"
        sx={{ color: "#9b9b9b", fontSize: "1rem", mb: 3 }}
      >
        You haven&apos;t placed any orders today
      </Typography>

      <Button
        component={Link}
        to="/"
        variant="contained"
        disableElevation
        sx={{
          backgroundColor: "#4184f3",
          textTransform: "none",
          px: 3,
          py: 1,
          fontSize: "1rem",
          "&:hover": { backgroundColor: "#336fd1" },
        }}
      >
        Get started
      </Button>
    </Container>
  );
}
