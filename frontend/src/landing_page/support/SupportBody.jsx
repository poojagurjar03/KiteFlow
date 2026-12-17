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
      "Resident individual",
      "Minor",
      "Non Resident Indian (NRI)",
      "Company, Partnership, HUF and LLP",
      "Glossary",
    ],
  },
  {
    title: "Your Zerodha Account",
    icon: <AccountCircleOutlinedIcon sx={{ color: "#387ed1" }} />,
    links: [
      "Your Profile",
      "Account modification",
      "Client Master Report (CMR) and Depository Participant (DP)",
      "Nomination",
      "Transfer and conversion of securities",
    ],
  },
  {
    title: "Kite",
    icon: <ArrowCircleLeftOutlinedIcon sx={{ color: "#387ed1" }} />,
    links: [
      "IPO",
      "Trading FAQs",
      "Margin Trading Facility (MTF) and Margins",
      "Charts and orders",
      "Alerts and Nudges",
      "General",
    ],
  },
  {
    title: "Funds",
    icon: <MonetizationOnOutlinedIcon sx={{ color: "#387ed1" }} />,
    links: ["Add money", "Withdraw money", "Add bank accounts", "eMandates"],
  },
  {
    title: "Console",
    icon: <DonutLargeOutlinedIcon sx={{ color: "#387ed1" }} />,
    links: [
      "Portfolio",
      "Corporate actions",
      "Funds statement",
      "Reports",
      "Profile",
      "Segments",
    ],
  },
  {
    title: "Coin",
    icon: <TollOutlinedIcon sx={{ color: "#387ed1" }} />,
    links: [
      "Mutual funds",
      "National Pension Scheme (NPS)",
      "Fixed Deposit (FD)",
      "Features on Coin",
      "Payments and Orders",
      "General",
    ],
  },
];

const featuredNotices = [
  "Surveillance measure on scrips - December 2026",
  "Latest Intraday leverages and Square-off timings",
];

const quickLinks = [
  "1. Track account opening",
  "2. Track segment activation",
  "3. Intraday margins",
  "4. Kite user manual",
  "5. Learn how to create a ticket",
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
                    <li key={item}>
                      <Link
                        href="#"
                        underline="none"
                        sx={{
                          color: "#387ed1",
                          fontSize: "1rem",
                          "&:hover": { color: "#424242" },
                        }}
                      >
                        {item}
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
                <li key={notice}>
                  <Link
                    href="#"
                    underline="always"
                    sx={{
                      color: "#387ed1",
                      fontSize: "1.1rem",
                      lineHeight: 1.6,
                      "&:hover": { color: "#424242" },
                    }}
                  >
                    {notice}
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
                  key={item}
                  divider={idx !== quickLinks.length - 1}
                  sx={{ px: 2.5, py: 1.3 }}
                >
                  <ListItemText
                    primary={
                      <Link
                        href="#"
                        underline="none"
                        sx={{
                          color: "#387ed1",
                          fontSize: "1rem",
                          "&:hover": { color: "#424242" },
                        }}
                      >
                        {item}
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
