import { Container, Box, Typography, Link, Stack } from "@mui/material";

export default function ChargesExplained() {
  return (
    <Container maxWidth={false} sx={{ py: 5 }}>
      <Typography
        variant="h4"
        sx={{
          color: "#424242",
          fontWeight: 500,
          fontSize: "1.7rem",
          mb: "2rem",
        }}
      >
        Charges explained
      </Typography>
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 4, md: 6 }}
        sx={{
          alignItems: "flex-start",
          mb: "2rem",
          mt: "3rem",
        }}
      >
        <Box sx={{ flex: 1, display: "block" }}>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            Securities/Commodities transaction tax
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem" }}
          >
            Tax by the government when transacting on the exchanges. Charged as
            above on both buy and sell sides when trading equity delivery.
            Charged only on selling side when trading intraday or on F&O.
            <br />
            <br />
            When trading at Zerodha, STT/CTT can be a lot more than the
            brokerage we charge. Important to keep a tab.
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            Transaction/Turnover Charges
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem" }}
          >
            Charged by exchanges (NSE, BSE, MCX) on the value of your
            transactions.
            <br />
            <br />
            BSE has revised transaction charges in XC, XD, XT, Z and ZP groups
            to ₹10,000 per crore w.e.f 01.01.2016. (XC and XD groups have been
            merged into a new group X w.e.f 01.12.2017)
            <br />
            <br />
            BSE has revised transaction charges in SS and ST groups to ₹1,00,000
            per crore of gross turnover.
            <br />
            <br />
            BSE has revised transaction charges for group A, B and other non
            exclusive scrips (non-exclusive scrips from group E, F, FC, G, GC,
            W, T) at ₹375 per crore of turnover on flat rate basis w.e.f.
            December 1, 2022.
            <br />
            <br />
            BSE has revised transaction charges in M, MT, TS and MS groups to
            ₹275 per crore of gross turnover.
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            Call & trade
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem" }}
          >
            Additional charges of ₹50 per order for orders placed through a
            dealer at Zerodha including auto square off orders.
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            Stamp charges
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem" }}
          >
            Stamp charges by the Government of India as per the Indian Stamp Act
            of 1899 for transacting in instruments on the stock exchanges and
            depositories.
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            NRI brokerage charges
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem", ml: "1rem" }}
          >
            <li>
              For a non-PIS account, 0.5% or ₹50 per executed order for equity
              and F&O (whichever is lower).
            </li>
            <li>
              For a PIS account, 0.5% or ₹200 per executed order for equity
              (whichever is lower).
            </li>
            <li>
              ₹500 + GST as yearly account maintenance charges (AMC) charges.
            </li>
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            Account with debit balance
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem" }}
          >
            Accounts with a debit balance will be charged an additional ₹20 per
            executed order.
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            Charges for Investor's Protection Fund Trust (IPFT) by NSE
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem", ml: "1rem" }}
          >
            <li>
              Equity and Futures - ₹0.01 per crore + GST of the traded value.
            </li>
            <li>
              Options - ₹0.01 per crore + GST traded value (premium value).
            </li>
            <li>
              Currency - ₹0.05 per lakh + GST of turnover for Futures and ₹2 per
              lakh + GST of premium for Options.
            </li>
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            Margin Trading Facility (MTF)
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem", ml: "1rem" }}
          >
            <li>
              MTF Interest: 0.04% per day (₹40 per lakh) on the funded amount.
              The interest is applied from T+1 day until the day MTF stocks are
              sold.
            </li>
            <li>
              MTF Brokerage: 0.3% or Rs. 20/executed order, whichever is lower.
            </li>
            <li>
              MTF pledge charge: ₹15 + GST per pledge and unpledge request per
              ISIN.
            </li>
          </Typography>
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            GST
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem" }}
          >
            Tax levied by the government on the services rendered. 18% of (
            brokerage + SEBI charges + transaction charges)
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            SEBI Charges
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem" }}
          >
            Charged at ₹10 per crore + GST by Securities and Exchange Board of
            India for regulating the markets.
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            DP (Depository participant)charges
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem" }}
          >
            ₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 Zerodha fee + ₹2.34 GST) is
            charged on the trading account ledger when stocks are sold,
            irrespective of quantity.
            <br />
            <br /> Female demat account holders (as first holder) will enjoy a
            discount of ₹0.25 per transaction on the CDSL fee. <br />
            <br />
            Debit transactions of mutual funds & bonds get an additional
            discount of ₹0.25 on the CDSL fee.
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            Pledging charges
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem" }}
          >
            ₹30 + GST per pledge request per ISIN.
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            AMC (Account maintenance charges)
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem" }}
          >
            Free for the first year on all new resident individual accounts.
            <br />
            <br /> For BSDA demat account: Zero charges if the holding value is
            less than ₹4,00,000. To learn more about BSDA,{" "}
            <Link
              href="https://support.zerodha.com/category/account-opening/offline-account-opening/bsda/articles/how-to-open-a-basic-service-demat-account-at-zerodha"
              target="_blank"
              rel="noopener noreferrer"
              underline="none"
              sx={{ color: "#387ed1", fontWeight: 500 }}
            >
              Click here
            </Link>
            <br />
            <br />
            For non-BSDA demat accounts: ₹300/year + 18% GST charged quarterly
            (90 days). To learn more about AMC,{" "}
            <Link
              href="https://support.zerodha.com/category/account-opening/charges-at-zerodha/statutory-and-exchange/articles/what-is-the-annual-maintenance-charge"
              target="_blank"
              rel="noopener noreferrer"
              underline="none"
              sx={{ color: "#387ed1", fontWeight: 500 }}
            >
              Click here
            </Link>
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            Corporate action order charges
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem" }}
          >
            ₹20 plus GST will be charged for OFS / buyback / takeover /
            delisting orders placed through Console.
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            Off-market transfer charges
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem" }}
          >
            ₹25 per transaction.
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            Physical CMR request
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem" }}
          >
            First CMR request is free. ₹20 + ₹100 (courier charge) + 18% GST for
            subsequent requests.
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            Payment gateway charges
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem" }}
          >
            ₹9 + GST (Not levied on transfers done via UPI)
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            Delayed Payment Charges
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem" }}
          >
            Interest is levied at 18% a year or 0.05% per day on the debit
            balance in your trading account.{" "}
            <Link
              href="https://support.zerodha.com/category/console/ledger/articles/interest-charges"
              target="_blank"
              rel="noopener noreferrer"
              underline="none"
              sx={{ color: "#387ed1", fontWeight: 500 }}
            >
              Learn more.
            </Link>
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
          >
            Trading using 3-in-1 account with block functionality
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#424242", lineHeight: 1.7, mb: "1rem", ml: "1rem" }}
          >
            <li>
              <b style={{ fontWeight: 500 }}>Delivery & MTF Brokerage:</b> 0.5%
              per executed order.
            </li>
            <li>
              <b style={{ fontWeight: 500 }}>Intraday Brokerage:</b> 0.05% per
              executed order.
            </li>
          </Typography>
        </Box>
      </Stack>
      <Typography
        variant="subtitle1"
        sx={{ fontSize: "1.2rem", color: "#424242", mb: "1rem" }}
      >
        Disclaimer
      </Typography>
      <Typography
        variant="body2"
        sx={{ color: "#424242", lineHeight: 1.7, mb: "4rem" }}
      >
        For Delivery based trades, a minimum of ₹0.01 will be charged per
        contract note. Clients who opt to receive physical contract notes will
        be charged ₹20 per contract note plus courier charges. Brokerage will
        not exceed the rates specified by SEBI and the exchanges. All statutory
        and regulatory charges will be levied at actuals. Brokerage is also
        charged on expired, exercised, and assigned options contracts. Free
        investments are available only for our retail individual clients.
        Companies, Partnerships, Trusts, and HUFs need to pay 0.1% or ₹20
        (whichever is less) as delivery brokerage. A brokerage of 0.25% of the
        contract value will be charged for contracts where physical delivery
        happens. For netted off positions in physically settled contracts, a
        brokerage of 0.1% will be charged.
      </Typography>
    </Container>
  );
}
