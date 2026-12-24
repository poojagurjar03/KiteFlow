import {
  Accordion,
  Container,
  Stack,
  Box,
  AccordionSummary,
  Typography,
  AccordionDetails,
  Link,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import ControlPointOutlinedIcon from "@mui/icons-material/ControlPointOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import ArrowCircleLeftOutlinedIcon from "@mui/icons-material/ArrowCircleLeftOutlined";
import MonetizationOnOutlinedIcon from "@mui/icons-material/MonetizationOnOutlined";
import DonutLargeOutlinedIcon from "@mui/icons-material/DonutLargeOutlined";
import TollOutlinedIcon from "@mui/icons-material/TollOutlined";
import ExpandMoreOutlinedIcon from "@mui/icons-material/ExpandMoreOutlined";

const ticketCategories = [
  {
    title: "Account Opening",
    icon: <ControlPointOutlinedIcon sx={{ color: "#387ed1" }} />,
    links: [
      {
        label: "Resident individual",
        url: "https://support.zerodha.com/category/account-opening/resident-individual",
      },
      {
        label: "Minor",
        url: "https://support.zerodha.com/category/account-opening/minor",
      },
      {
        label: "Non Resident Indian (NRI)",
        url: "https://support.zerodha.com/category/account-opening/nri-account-opening",
      },
      {
        label: "Company, Partnership, HUF and LLP",
        url: "https://support.zerodha.com/category/account-opening/company-partnership-and-huf-account-opening",
      },
      {
        label: "Glossary",
        url: "https://support.zerodha.com/category/account-opening/glossary",
      },
    ],
  },
  {
    title: "Your Zerodha Account",
    icon: <AccountCircleOutlinedIcon sx={{ color: "#387ed1" }} />,
    links: [
      {
        label: "Your Profile",
        url: "https://support.zerodha.com/category/your-zerodha-account/your-profile",
      },
      {
        label: "Account modification",
        url: "https://support.zerodha.com/category/your-zerodha-account/account-modification-and-segment-addition",
      },
      {
        label: "Client Master Report (CMR) and Depository Participant (DP)",
        url: "https://support.zerodha.com/category/your-zerodha-account/dp-id-and-bank-details",
      },
      {
        label: "Nomination",
        url: "https://support.zerodha.com/category/your-zerodha-account/nomination-process",
      },
      {
        label: "Transfer and conversion of securities",
        url: "https://support.zerodha.com/category/your-zerodha-account/transfer-of-shares-and-conversion-of-shares",
      },
    ],
  },
  {
    title: "Kite",
    icon: <ArrowCircleLeftOutlinedIcon sx={{ color: "#387ed1" }} />,
    links: [
      {
        label: "IPO",
        url: "https://support.zerodha.com/category/trading-and-markets/ipo",
      },
      {
        label: "Trading FAQs",
        url: "https://support.zerodha.com/category/trading-and-markets/trading-faqs",
      },
      {
        label: "Margin Trading Facility (MTF) and Margins",
        url: "https://support.zerodha.com/category/trading-and-markets/margins",
      },
      {
        label: "Charts and orders",
        url: "https://support.zerodha.com/category/trading-and-markets/charts-and-orders",
      },
      {
        label: "Alerts and Nudges",
        url: "https://support.zerodha.com/category/trading-and-markets/alerts-and-nudges",
      },
      {
        label: "General",
        url: "https://support.zerodha.com/category/trading-and-markets/general-kite",
      },
    ],
  },
  {
    title: "Funds",
    icon: <MonetizationOnOutlinedIcon sx={{ color: "#387ed1" }} />,
    links: [
      {
        label: "Add money",
        url: "https://support.zerodha.com/category/funds/adding-funds",
      },
      {
        label: "Withdraw money",
        url: "https://support.zerodha.com/category/funds/fund-withdrawal",
      },
      {
        label: "Add bank accounts",
        url: "https://support.zerodha.com/category/funds/adding-bank-accounts",
      },
      {
        label: "eMandates",
        url: "https://support.zerodha.com/category/funds/mandate",
      },
    ],
  },
  {
    title: "Console",
    icon: <DonutLargeOutlinedIcon sx={{ color: "#387ed1" }} />,
    links: [
      {
        label: "Portfolio",
        url: "https://support.zerodha.com/category/console/portfolio",
      },
      {
        label: "Corporate actions",
        url: "https://support.zerodha.com/category/console/corporate-actions",
      },
      {
        label: "Funds statement",
        url: "https://support.zerodha.com/category/console/funds-statement",
      },
      {
        label: "Reports",
        url: "https://support.zerodha.com/category/console/reports",
      },
      {
        label: "Profile",
        url: "https://support.zerodha.com/category/console/profile",
      },
      {
        label: "Segments",
        url: "https://support.zerodha.com/category/console/segments",
      },
    ],
  },
  {
    title: "Coin",
    icon: <TollOutlinedIcon sx={{ color: "#387ed1" }} />,
    links: [
      {
        label: "Mutual funds",
        url: "https://support.zerodha.com/category/mutual-funds/understanding-mutual-funds",
      },
      {
        label: "National Pension Scheme (NPS)",
        url: "https://support.zerodha.com/category/mutual-funds/nps",
      },
      {
        label: "Fixed Deposit (FD)",
        url: "https://support.zerodha.com/category/mutual-funds/fixed-deposits",
      },
      {
        label: "Features on Coin",
        url: "https://support.zerodha.com/category/mutual-funds/coin-app",
      },
      {
        label: "Payments and Orders",
        url: "https://support.zerodha.com/category/mutual-funds/transaction-and-payment",
      },
      {
        label: "General",
        url: "https://support.zerodha.com/category/mutual-funds/general-coin",
      },
    ],
  },
];

const featuredNotices = [
  {
    label: "Surveillance measure on scrips - December 2026",
    url: "https://zerodha.com/marketintel/bulletin/",
  },
  {
    label: "Latest Intraday leverages and Square-off timings",
    url: "https://zerodha.com/margin-calculator/Equity/",
  },
];

const quickLinks = [
  { label: "1. Track account opening", url: "https://support.zerodha.com/" },
  { label: "2. Track segment activation", url: "https://support.zerodha.com/" },
  {
    label: "3. Intraday margins",
    url: "https://zerodha.com/margin-calculator/Equity/",
  },
  { label: "4. Kite user manual", url: "https://kite.trade/docs/kite/" },
  {
    label: "5. Learn how to create a ticket",
    url: "https://support.zerodha.com/category/your-zerodha-account/your-profile/ticket-creation",
  },
];

export default function SupportBody() {
  return (
    <Container maxWidth={false} sx={{ py: 5 }}>
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 4, md: 5 }}
        sx={{ alignItems: "flex-start" }}
      >
        <Box sx={{ flex: 7, width: "100%" }}>
          {ticketCategories.map((category) => (
            <Accordion
              key={category.title}
              disableGutters
              elevation={0}
              sx={{
                border: "1px solid #e0e0e0",
                borderRadius: "4px !important",
                mb: 2.5,
                "&::before": { display: "none" },
              }}
            >
              <AccordionSummary
                expandIcon={
                  <ExpandMoreOutlinedIcon sx={{ color: "#387ed1" }} />
                }
                sx={{
                  py: 0.75,
                  px: 2.5,
                  transition:
                    "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease",
                  "&:before": { display: "none" },
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 4px 14px rgba(0, 0, 0, 0.08)",
                    borderColor: "#d8d8d8",
                  },
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      backgroundColor: "#f2f7fd",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {category.icon}
                  </Box>
                  <Typography
                    sx={{
                      fontWeight: 500,
                      fontSize: "1.3rem",
                      color: "#424242",
                    }}
                  >
                    {category.title}
                  </Typography>
                </Box>
              </AccordionSummary>

              <AccordionDetails
                sx={{
                  borderTop: "1px solid #eeeeee",
                  px: 5,
                  py: 2,
                }}
              >
                <Box
                  component="ul"
                  sx={{
                    m: 0,
                    pl: 2,
                    color: "#387ed1",
                    "& li": { mb: 1.2 },
                  }}
                >
                  {category.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        underline="none"
                        sx={{
                          color: "#387ed1",
                          fontSize: "1rem",
                          "&:hover": { color: "#424242" },
                        }}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </Box>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>

        <Box sx={{ flex: 3, width: "100%" }}>
          <Box
            sx={{
              backgroundColor: "#fdf3e7",
              borderLeft: "6px solid #ff9800",
              px: 2.5,
              py: 2,
              mb: 3,
            }}
          >
            <Box
              component="ul"
              sx={{
                m: 0,
                pl: 2.5,
                color: "#387ed1",
                "& li:not(:last-child)": { mb: 1.5 },
              }}
            >
              {featuredNotices.map((notice) => (
                <li key={notice.label}>
                  <Link
                    href={notice.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    underline="always"
                    sx={{
                      color: "#387ed1",
                      fontSize: "1.1rem",
                      lineHeight: 1.6,
                      "&:hover": { color: "#424242" },
                    }}
                  >
                    {notice.label}
                  </Link>
                </li>
              ))}
            </Box>
          </Box>

          <Box
            sx={{
              border: "1px solid #e0e0e0",
              borderRadius: "4px",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                backgroundColor: "#f6f6f6",
                px: 2.5,
                py: 1.5,
                borderBottom: "1px solid #e0e0e0",
              }}
            >
              <Typography
                sx={{
                  fontWeight: 500,
                  fontSize: "1.2rem",
                  color: "#424242",
                }}
              >
                Quick links
              </Typography>
            </Box>

            <List disablePadding>
              {quickLinks.map((item, idx) => (
                <ListItem
                  key={item.label}
                  divider={idx !== quickLinks.length - 1}
                  sx={{ px: 2.5, py: 1.3 }}
                >
                  <ListItemText
                    primary={
                      <Link
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        underline="none"
                        sx={{
                          color: "#387ed1",
                          fontSize: "1rem",
                          "&:hover": { color: "#424242" },
                        }}
                      >
                        {item.label}
                      </Link>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Box>
        </Box>
      </Stack>
    </Container>
  );
}
