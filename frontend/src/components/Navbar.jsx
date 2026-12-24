import * as React from "react";
import {
  Box,
  Container,
  AppBar,
  Typography,
  Toolbar,
  IconButton,
  Button,
  Popover,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Logo from "../assets/logo.svg";
import { Link as RouterLink } from "react-router-dom";
import { NavLink } from "react-router-dom";

const pages = [
  { label: "Signup", path: "/signup" },
  { label: "About", path: "/about" },
  { label: "Products", path: "/products" },
  { label: "Pricing", path: "/pricing" },
  { label: "Support", path: "/support" },
];

const menuProducts = [
  { title: "Kite", subtitle: "Trading Platform", icon: "" },
  { title: "Console", subtitle: "Trading Platform", icon: "" },
  {
    title: "Kite Connect",
    subtitle: "Trading Platform",
    icon: "",
  },
  { title: "Coin", subtitle: "Trading Platform", icon: "" },
];

export default function Navbar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #f1f1f1",
        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.04)",
      }}
    >
      <Container maxWidth={false} disableGutters sx={{ px: "5px" }}>
        <Toolbar disableGutters>
          <RouterLink className="navbar-logo" to="/">
            <img
              src={Logo}
              alt="Zerodha Logo"
              style={{
                width: "9.3rem",
                display: "block",
                height: "1.2rem",
              }}
            />
          </RouterLink>

          <Box
            sx={{
              flexGrow: 1,
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: 3,
            }}
          >
            <Box
              sx={{
                display: { xs: "none", lg: "flex" },
                gap: 4,
              }}
            >
              {pages.map((page) => (
                <Button
                  key={page.label}
                  component={NavLink}
                  to={page.path}
                  onClick={handleCloseNavMenu}
                  sx={{
                    my: 2,
                    color: "#666666",
                    textTransform: "none",
                    fontSize: "1rem",
                    "&:hover, &.active": {
                      color: "#387ed1",
                      backgroundColor: "transparent",
                    },
                  }}
                >
                  {page.label}
                </Button>
              ))}
            </Box>

            <IconButton
              size="large"
              aria-controls="popover-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              sx={{ color: "#424242" }}
            >
              <MenuIcon />
            </IconButton>

            <Popover
              id="popover-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              slotProps={{ paper: { sx: { mt: "16px" } } }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
            >
              <Box
                sx={{
                  display: { xs: "grid", lg: "none" },
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: 1,
                  p: 2,
                  borderBottom: "1px solid #eeeeee",
                }}
              >
                {pages.map((page) => (
                  <Button
                    key={page.label}
                    component={NavLink}
                    to={page.path}
                    onClick={handleCloseNavMenu}
                    sx={{
                      justifyContent: "flex-start",
                      textTransform: "none",
                      color: "#424242",
                      "&:hover, &.active": {
                        color: "#387ed1",
                        backgroundColor: "transparent",
                      },
                    }}
                  >
                    {page.label}
                  </Button>
                ))}
              </Box>
              <Box
                sx={{
                  width: {
                    xs: "90vw",
                    md: "750px",
                  },
                  p: 3,
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, 1fr)",
                    md: "repeat(4, 1fr)",
                  },
                  gap: 2,
                }}
              >
                {menuProducts.map((product) => (
                  <Button
                    key={product.title}
                    onClick={handleCloseNavMenu}
                    sx={{
                      textTransform: "none",
                      justifyContent: "flex-start",
                      alignItems: "flex-start",
                    }}
                  >
                    {product.icon && (
                      <img src={product.icon} alt={product.title} />
                    )}
                    <Box sx={{ display: "flex", flexDirection: "column" }}>
                      <Typography
                        sx={{
                          flexDirection: "column",
                          display: "flex",
                          textAlign: "left",
                          color: "#424242",
                        }}
                      >
                        {product.title}
                      </Typography>
                      <Typography
                        sx={{
                          flexDirection: "column",
                          display: "flex",
                          textAlign: "left",
                          color: "#5f5f5f",
                        }}
                      >
                        {product.subtitle}
                      </Typography>
                    </Box>
                  </Button>
                ))}
              </Box>
            </Popover>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
