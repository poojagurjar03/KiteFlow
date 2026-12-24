import { Container, Box, Typography, Stack, Link } from "@mui/material";
import Logo from "../assets/logo.svg";
import XIcon from "@mui/icons-material/X";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import YouTubeIcon from "@mui/icons-material/YouTube";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import TelegramIcon from "@mui/icons-material/Telegram";
import AppStoreImg from "../assets/appstoreBadge.svg";
import GooglePlayImg from "../assets/googlePlayBadge.svg";
import { Link as RouterLink } from "react-router-dom";

const accounts = [
  "Open demat account",
  "Minor demat account",
  "NRI demat account",
  "HUF demat account",
  "Commodity",
  "Dematerialisation",
  "Fund transfer",
  " MTF",
];

const supports = [
  "Support portal",
  "Contact us",
  "How to file a complaint?",
  "Status of your complaints",
  "Bulletin",
  "Circular",
  "Z-Connect blog",
  " Downloads",
];

const companies = [
  "About",
  " Philosophy",
  "Press & media",
  "Careers",
  "Zerodha Cares (CSR)",
  "Zerodha.tech",
  "Open source",
  "Referral program",
];

const quickLinks = [
  "Brokerage charges",
  "Upcoming IPOs",
  "Market holidays",
  "Economic calendar",
  " Calculators",
  "Markets",
  "Sectors",
  "Gift Nifty",
];

const linkStyle = {
  color: "#515050",
  fontSize: "1.1rem",
  "&:hover": { color: "#387ed1" },
  display: "flex",
  gap: 0.75,
  alignItems: "center",
  mb: "1rem",
};

export default function Footer() {
  return (
    <section
      className="footer"
      style={{
        backgroundColor: "#fbfbfb",
        borderTop: "1px solid #dbdbdb",
        width: "100%",
      }}
    >
      <Container maxWidth={false} disableGutters sx={{ px: "1rem", py: 5 }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 4, md: 6 }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              flexDirection: "column",
            }}
          >
            <Link component={RouterLink} to="/" className="navbar-logo">
              <img
                src={Logo}
                alt="Zerodha Logo"
                style={{
                  width: "9.3rem",
                  display: "block",
                  height: "1.2rem",
                  marginBottom: "1rem",
                }}
              />
            </Link>
            <Typography
              variant="body1"
              sx={{
                mt: "1rem",
                color: "#515050",
                display: "flex",
                alignItems: "center",
              }}
            >
              &copy; 2010 - 2026, Zerodha Broking Ltd. <br />
              All rights reserved.
            </Typography>
            <Box
              sx={{
                mt: "2rem",
                display: "flex",
                alignItems: "center",
                gap: 2.5,
                pb: "1rem",
                borderBottom: "1px solid #eeeeee",
                color: "#666666",
                "& svg": {
                  fontSize: "1.5rem",
                  cursor: "pointer",
                  "&:hover": { color: "#387ed1" },
                },
              }}
            >
              <XIcon />
              <FacebookIcon />
              <InstagramIcon />
              <LinkedInIcon />
            </Box>
            <Box
              sx={{
                mt: "2rem",
                mb: "2rem",
                display: "flex",
                alignItems: "center",
                gap: 2.5,
                color: "#666666",
                "& svg": {
                  fontSize: "1.7rem",
                  cursor: "pointer",
                  "&:hover": { color: "#387ed1" },
                },
              }}
            >
              <YouTubeIcon />
              <WhatsAppIcon />
              <TelegramIcon />
            </Box>
            <Box
              sx={{
                mt: "1rem",
              }}
            >
              <a className="appStoreImg" href="/">
                <img
                  src={AppStoreImg}
                  alt="AppStore Image"
                  style={{
                    width: "auto",
                    height: "36px",
                    marginRight: "1rem",
                  }}
                />
              </a>
              <a className="playStoreImg" href="/">
                <img
                  src={GooglePlayImg}
                  alt="PlayStore Image"
                  style={{
                    width: "auto",
                    height: "36px",
                  }}
                />
              </a>
            </Box>
          </Box>

          <Box
            sx={{
              flex: 1,
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(4, 1fr)",
              },
              gap: { xs: 3, md: 4 },
            }}
          >
            <Box>
              <Typography
                variant="h6"
                sx={{ color: "#343333", fontWeight: 500, mb: "1rem" }}
              >
                Account
              </Typography>
              {accounts.map((account) =>
                account === "Open demat account" ? (
                  <Link
                    key={account}
                    component={RouterLink}
                    to="/signup"
                    underline="none"
                    sx={linkStyle}
                  >
                    {account}
                  </Link>
                ) : (
                  <Link key={account} underline="none" href="#" sx={linkStyle}>
                    {account}
                  </Link>
                ),
              )}
            </Box>

            <Box>
              <Typography
                variant="h6"
                sx={{ color: "#343333", fontWeight: 500, mb: "1rem" }}
              >
                Support
              </Typography>
              {supports.map((support) =>
                support === "Support portal" ? (
                  <Link
                    key={support}
                    component={RouterLink}
                    to="/support"
                    underline="none"
                    sx={linkStyle}
                  >
                    {support}
                  </Link>
                ) : (
                  <Link key={support} underline="none" href="#" sx={linkStyle}>
                    {support}
                  </Link>
                ),
              )}
            </Box>

            <Box>
              <Typography
                variant="h6"
                sx={{ color: "#343333", fontWeight: 500, mb: "1rem" }}
              >
                Company
              </Typography>
              {companies.map((company) =>
                company === "About" ? (
                  <Link
                    key={company}
                    component={RouterLink}
                    to="/about"
                    underline="none"
                    sx={linkStyle}
                  >
                    {company}
                  </Link>
                ) : (
                  <Link key={company} underline="none" href="#" sx={linkStyle}>
                    {company}
                  </Link>
                ),
              )}
            </Box>

            <Box>
              <Typography
                variant="h6"
                sx={{ color: "#343333", fontWeight: 500, mb: "1rem" }}
              >
                Quick links
              </Typography>
              {quickLinks.map((quickLink) =>
                quickLink === "Brokerage charges" ? (
                  <Link
                    key={quickLink}
                    component={RouterLink}
                    to="/pricing"
                    underline="none"
                    sx={linkStyle}
                  >
                    {quickLink}
                  </Link>
                ) : (
                  <Link
                    key={quickLink}
                    underline="none"
                    href="#"
                    sx={linkStyle}
                  >
                    {quickLink}
                  </Link>
                ),
              )}
            </Box>
          </Box>
        </Stack>
        <Box sx={{ mt: "2rem" }}>
          <Typography
            variant="body2"
            sx={{
              color: "#757575",
              fontSize: "0.8rem",
              opacity: 0.7,
              lineHeight: 1.8,
              mb: "1rem",
            }}
          >
            Zerodha Broking Limited: Member of NSE, BSE, MCX & MSEI – SEBI
            Registration no.: INZ000031633 CDSL/NSDL: Depository services
            through Zerodha Broking Limited – SEBI Registration no.:
            IN-DP-431-2019, CIN: U65929KA2018PLC116815, Registered Address:
            #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
            J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any
            complaints pertaining to securities broking please write to
            complaints@zerodha.com, for DP related to dp@zerodha.com. Please
            ensure you carefully read the Risk Disclosure Document as prescribed
            by SEBI | ICF
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#757575",
              fontSize: "0.8rem",
              opacity: 0.7,
              lineHeight: 1.8,
              mb: "1rem",
            }}
          >
            Procedure to file a complaint on SEBI SCORES/SMARTODR: Register on
            SCORES portal & SMARTODR. Mandatory details for filing complaints on
            SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits:
            Effective Communication, Speedy redressal of grievances
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#757575",
              fontSize: "0.8rem",
              opacity: 0.7,
              lineHeight: 1.8,
              mb: "1rem",
            }}
          >
            Smart Online Dispute Resolution | Grievances Redressal Mechanism |
            Project Jagrook by SEBI
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#757575",
              fontSize: "0.8rem",
              opacity: 0.7,
              lineHeight: 1.8,
              mb: "1rem",
            }}
          >
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#757575",
              fontSize: "0.8rem",
              opacity: 0.7,
              lineHeight: 1.8,
            }}
          >
            Attention investors: 1) Stock brokers can accept securities as
            margins from clients only by way of pledge in the depository system
            w.e.f September 01, 2020. 2) Update your e-mail and phone number
            with your stock broker / depository participant and receive OTP
            directly from depository on your e-mail and/or mobile number to
            create pledge. 3) Check your securities / MF / bonds in the
            consolidated account statement issued by NSDL/CDSL every month.
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#757575",
              fontSize: "0.8rem",
              opacity: 0.7,
              lineHeight: 1.8,
              mb: "1rem",
            }}
          >
            India's largest broker based on networth as per NSE. NSE broker
            factsheet
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#757575",
              fontSize: "0.8rem",
              opacity: 0.7,
              lineHeight: 1.8,
              mb: "1rem",
            }}
          >
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers/depository
            participants. Receive information of your transactions directly from
            Exchange/Depositories on your mobile/email at the end of the day.
            Issued in the interest of investors. KYC is one time exercise while
            dealing in securities markets - once KYC is done through a SEBI
            registered intermediary (broker, DP, Mutual Fund etc.), you need not
            undergo the same process again when you approach another
            intermediary." Dear Investor, if you are subscribing to an IPO,
            there is no need to issue a cheque. Please write the Bank account
            number and sign the IPO application form to authorize your bank to
            make payment in case of allotment. In case of non allotment the
            funds will remain in your bank account. As a business we don't give
            stock tips, and have not authorized anyone to trade on behalf of
            others. If you find anyone claiming to be part of Zerodha and
            offering such services, please create a ticket here.
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#757575",
              fontSize: "0.8rem",
              opacity: 0.7,
              lineHeight: 1.8,
              mb: "1rem",
            }}
          >
            *Customers availing insurance advisory services offered by Ditto
            (Ditto Insurance Advisory Private Limited, formerly Tacterial
            Consulting Private Limited | IRDAI Registered Corporate Agent
            (Composite) License No CA0738) will not have access to the exchange
            investor grievance redressal forum, SEBI SCORES/ODR, or arbitration
            mechanism for such products.
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#757575",
              fontSize: "0.8rem",
              opacity: 0.7,
              lineHeight: 1.8,
              mb: "1rem",
            }}
          >
            Fixed deposit products offered on this platform are third-party
            products (TPP) and are not Exchange traded products. These are
            offered through Blostem Fintech Private Limited. Zerodha Broking
            Limited (SEBI Registration No.: INZ000031633) is acting solely as a
            distributor for these products. Any disputes arising with respect to
            such distribution activity will not have access to SEBI SCORES/ODR,
            Exchange Investor Grievance Redressal Forum, or Arbitration
            mechanism. Fixed deposits are regulated by the Reserve Bank of India
            (RBI).
          </Typography>
        </Box>
      </Container>
    </section>
  );
}
