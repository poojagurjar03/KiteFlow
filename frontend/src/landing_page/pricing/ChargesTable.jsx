import {
  Container,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Link,
} from "@mui/material";

const extraChargeTables = [
  {
    title: "Charges for account opening",
    headers: ["Type of account", "Charges"],
    rows: [
      ["Individual account", { badge: "FREE" }],
      ["Minor account", { badge: "FREE" }],
      ["NRI account", "₹ 500"],
      [
        "HUF account",
        <>
          <FreeBadge /> (online) / ₹ 500 (offline)
        </>,
      ],
      ["Partnership, LLP, and Corporate accounts (offline only)", "₹ 500"],
    ],
  },
  {
    title: "Demat AMC (Annual Maintenance Charge)",
    subtitle: (
      <>
        <strong>Free for first year*</strong>
        <br />
        From second year onwards, for BSDA accounts:
      </>
    ),
    headers: ["Value of holdings", "AMC"],
    rows: [
      ["Up to ₹4 lakh", { badge: "FREE" }],
      ["₹4 lakh – ₹10 lakh", "₹100 per year + 18% GST, charged quarterly"],
      ["Above ₹10 lakh", "₹300 per year + 18% GST, charged quarterly"],
    ],
    footerNote: (
      <>
        For a non-BSDA account, AMC is ₹300 per year + 18% GST, regardless of
        holdings value, charged quarterly.
        <br />
        To learn more about BSDA,{" "}
        <Link
          href="https://support.zerodha.com/category/account-opening/offline-account-opening/bsda/articles/how-to-open-a-basic-service-demat-account-at-zerodha"
          target="_blank"
          rel="noopener noreferrer"
          underline="none"
          sx={{ color: "#387ed1", fontWeight: 500 }}
        >
          click here
        </Link>
        . To learn more about AMC,{" "}
        <Link
          href="https://support.zerodha.com/category/account-opening/charges-at-zerodha/statutory-and-exchange/articles/what-is-the-annual-maintenance-charge"
          target="_blank"
          rel="noopener noreferrer"
          underline="none"
          sx={{ color: "#387ed1", fontWeight: 500 }}
        >
          click here
        </Link>
        .
        <br />
        <Box component="span" sx={{ fontSize: "0.78rem", color: "#666666" }}>
          *Resident individual accounts only.
        </Box>
      </>
    ),
  },
  {
    title: "Charges for optional value added services",
    headers: ["Service", "Billing Frequency", "Charges"],
    rows: [
      [
        "Tickertape",
        "Monthly / Quarterly / Annual",
        "Free: 0 | Pro: 249/699/2399",
      ],
      ["Smallcase", "Per transaction", "Buy & Invest More: 100 | SIP: 10"],
      ["Kite Connect", "Monthly", "Connect: 500 | Personal: Free"],
    ],
  },
];

function FreeBadge() {
  return (
    <Box
      component="span"
      sx={{
        backgroundColor: "#4caf50",
        color: "#ffffff",
        fontSize: "0.72rem",
        fontWeight: 600,
        px: 1.2,
        py: 0.35,
        borderRadius: "3px",
        letterSpacing: "0.5px",
        display: "inline-block",
      }}
    >
      FREE
    </Box>
  );
}

export default function ChargesTable() {
  return (
    <Container maxWidth={false} sx={{ py: 5 }}>
      {extraChargeTables.map((section) => (
        <Box key={section.title} sx={{ mt: 6 }}>
          <Typography
            variant="h4"
            sx={{
              color: "#424242",
              fontSize: "1.6rem",
              fontWeight: 500,
              mb: section.subtitle ? 1.5 : 3,
            }}
          >
            {section.title}
          </Typography>

          {section.subtitle && (
            <Typography
              sx={{
                color: "#545454",
                fontSize: "0.9rem",
                lineHeight: 1.8,
                mb: 2,
              }}
            >
              {section.subtitle}
            </Typography>
          )}

          <TableContainer
            sx={{ border: "1px solid #e0e0e0", borderRadius: "4px" }}
          >
            <Table>
              <TableHead>
                <TableRow>
                  {section.headers.map((header) => (
                    <TableCell
                      key={header}
                      sx={{
                        fontWeight: 500,
                        color: "#424242",
                        fontSize: "0.95rem",
                        borderBottom: "1px solid #e0e0e0",
                      }}
                    >
                      {header}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {section.rows.map((row, rowIdx) => (
                  <TableRow
                    key={rowIdx}
                    sx={{
                      "&:nth-of-type(even)": { backgroundColor: "#fbfbfb" },
                      "& td": { borderBottom: "none" },
                    }}
                  >
                    {row.map((cell, cellIdx) => (
                      <TableCell
                        key={cellIdx}
                        sx={{ color: "#424242", fontSize: "0.92rem" }}
                      >
                        {cell && typeof cell === "object" && "badge" in cell ? (
                          <FreeBadge />
                        ) : (
                          cell
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {section.footerNote && (
            <Typography
              sx={{
                color: "#545454",
                fontSize: "0.85rem",
                lineHeight: 1.8,
                mt: 2,
              }}
            >
              {section.footerNote}
            </Typography>
          )}
        </Box>
      ))}
    </Container>
  );
}
