import {
  Box,
  Button,
  Container,
  Typography,
  Stack,
  TextField,
  InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function Hero() {
  return (
    <Box
      sx={{
        backgroundColor: "#f6f6f6",
        height: "260px",
        borderBottom: "1px solid #e5e5e5",
      }}
    >
      <Container maxWidth={false} sx={{ py: 5 }}>
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography
            variant="h3"
            sx={{ color: "#424242", fontWeight: 600, fontSize: "2.6rem" }}
          >
            Support Portal
          </Typography>
          <Button
            href="https://support.zerodha.com/login?next=%2Ftickets%2F"
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            size="small"
            sx={{
              textTransform: "none",
              fontSize: "1.1rem",
              fontWeight: 500,
              lineHeight: 1.8,
              minHeight: "auto",
              minWidth: "auto",
              px: "20px",
              py: "6px",
              "&:hover": {
                backgroundColor: "#000000",
              },
            }}
          >
            My tickets
          </Button>
        </Stack>

        <TextField
          fullWidth
          placeholder="Eg: How do I activate F&O, why is my order getting rejected ..."
          sx={{
            mt: "1rem",
            bgcolor: "#ffffff",
            borderRadius: 1,
            "& .MuiOutlinedInput-root": {
              height: 70,
              transition: "box-shadow 0.2s ease",
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#e0e0e0",
                borderWidth: "1px",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#d0d0d0",
              },
              "&.Mui-focused": {
                boxShadow: "0 4px 12px rgba(71, 71, 71, 0.08)",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#d0d0d0",
                  borderWidth: "1px",
                },
              },
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#e5e5e5" }} />
                </InputAdornment>
              ),
            },
          }}
        />
      </Container>
    </Box>
  );
}
