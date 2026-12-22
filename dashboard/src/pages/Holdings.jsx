import {
  Container,
  Typography,
  Box,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { holdings } from "../data/data";

export default function Holdings() {
  return (
    <Container sx={{ pt: "1.5rem", pb: "3rem" }}>
      <Typography
        variant="h5"
        sx={{
          fontSize: "1.3rem",
          color: "#424242",
          fontWeight: 400,
          mb: 3,
        }}
      >
        Holdings ({holdings.length})
      </Typography>

      <TableContainer
        sx={{
          borderTop: "1px solid #e5e5e5",
          borderBottom: "1px solid #e5e5e5",
        }}
      >
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ color: "#9b9b9b", fontWeight: 400, py: 1.5 }}>
                Instrument
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "#9b9b9b", fontWeight: 400 }}
              >
                Qty.
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "#9b9b9b", fontWeight: 400 }}
              >
                Avg. cost
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "#9b9b9b", fontWeight: 400 }}
              >
                LTP
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "#9b9b9b", fontWeight: 400 }}
              >
                Cur. val
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "#9b9b9b", fontWeight: 400 }}
              >
                P&amp;L
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "#9b9b9b", fontWeight: 400 }}
              >
                Net chg.
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "#9b9b9b", fontWeight: 400 }}
              >
                Day chg.
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {holdings.map((stock) => {
              const curValue = stock.price * stock.qty;
              const pnl = curValue - stock.avg * stock.qty;
              const isProfit = pnl >= 0;

              return (
                <TableRow
                  key={stock.name}
                  sx={{ "&:hover": { backgroundColor: "#f9f9f9" } }}
                >
                  <TableCell sx={{ color: "#424242", py: 1.5 }}>
                    {stock.name}
                  </TableCell>
                  <TableCell align="right" sx={{ color: "#424242" }}>
                    {stock.qty}
                  </TableCell>
                  <TableCell align="right" sx={{ color: "#424242" }}>
                    {stock.avg.toFixed(2)}
                  </TableCell>
                  <TableCell align="right" sx={{ color: "#424242" }}>
                    {stock.price.toFixed(2)}
                  </TableCell>
                  <TableCell align="right" sx={{ color: "#424242" }}>
                    {curValue.toFixed(2)}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{ color: isProfit ? "#4caf50" : "#DF514C" }}
                  >
                    {pnl.toFixed(2)}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{ color: stock.isLoss ? "#DF514C" : "#4caf50" }}
                  >
                    {stock.net}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{ color: stock.isLoss ? "#DF514C" : "#4caf50" }}
                  >
                    {stock.day}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 3, sm: 8 }}
        sx={{ mt: 5 }}
      >
        <Box>
          <Typography
            sx={{ fontSize: "1.6rem", fontWeight: 400, color: "#424242" }}
          >
            29,875.
            <Box component="span" sx={{ fontSize: "1rem" }}>
              55
            </Box>
          </Typography>
          <Typography sx={{ fontSize: "0.85rem", color: "#9b9b9b", mt: 0.5 }}>
            Total investment
          </Typography>
        </Box>

        <Box>
          <Typography
            sx={{ fontSize: "1.6rem", fontWeight: 400, color: "#424242" }}
          >
            31,428.
            <Box component="span" sx={{ fontSize: "1rem" }}>
              95
            </Box>
          </Typography>
          <Typography sx={{ fontSize: "0.85rem", color: "#9b9b9b", mt: 0.5 }}>
            Current value
          </Typography>
        </Box>

        <Box>
          <Typography
            sx={{ fontSize: "1.6rem", fontWeight: 400, color: "#4caf50" }}
          >
            1,553.40 (+5.20%)
          </Typography>
          <Typography sx={{ fontSize: "0.85rem", color: "#9b9b9b", mt: 0.5 }}>
            P&amp;L
          </Typography>
        </Box>
      </Stack>
    </Container>
  );
}
