import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import KiteLogo from "../assets/kiteLogo.svg";
import ProfileIcon from "../assets/supportportal.png";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import DonutLargeOutlinedIcon from "@mui/icons-material/DonutLargeOutlined";
import FiberSmartRecordOutlinedIcon from "@mui/icons-material/FiberSmartRecordOutlined";
import ExploreOutlinedIcon from "@mui/icons-material/ExploreOutlined";
import QuizOutlinedIcon from "@mui/icons-material/QuizOutlined";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import ExitToAppOutlinedIcon from "@mui/icons-material/ExitToAppOutlined";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import SupportOutlinedIcon from "@mui/icons-material/SupportOutlined";
import Stack from "@mui/material/Stack";
import { indices } from "../data/data";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", path: "/" },
  { label: "Orders", path: "/orders" },
  { label: "Holdings", path: "/holdings" },
  { label: "Positions", path: "/positions" },
  { label: "Bids", path: "/bids" },
  { label: "Funds", path: "/funds" },
];

const settings = [
  {
    title: "My Profile",
    icon: <PersonOutlinedIcon sx={{ color: "#373636" }} />,
  },
  {
    title: "Console",
    icon: <DonutLargeOutlinedIcon sx={{ color: "#373636" }} />,
  },
  {
    title: "Coin",
    icon: <FiberSmartRecordOutlinedIcon sx={{ color: "#373636" }} />,
  },
  {
    title: "Support",
    icon: <SupportOutlinedIcon sx={{ color: "#373636" }} />,
  },
  {
    title: "Invite friends",
    icon: <PersonAddAltOutlinedIcon sx={{ color: "#373636" }} />,
  },
  {
    title: "Tour Kite",
    icon: <ExploreOutlinedIcon sx={{ color: "#373636" }} />,
  },
  {
    title: "Keyboard shortcuts",
    icon: <GridViewOutlinedIcon sx={{ color: "#373636" }} />,
  },
  {
    title: "User manual",
    icon: <QuizOutlinedIcon sx={{ color: "#373636" }} />,
  },
  {
    title: "Logout",
    icon: <ExitToAppOutlinedIcon sx={{ color: "#373636" }} />,
  },
];

export default function TopBar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const FRONTEND_URL =
    import.meta.env.VITE_FRONTEND_URL || "http://localhost:5173";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    window.location.href = `${FRONTEND_URL}/signup`;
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
      <Toolbar disableGutters>
        <Stack
          direction="row"
          spacing={3}
          sx={{
            borderRight: "1px solid #e5e5e5",
            pr: 3,
            width: { md: "472px" },
            boxSizing: "border-box",
            flexShrink: 0,
            px: 3,
          }}
        >
          {indices.map((index) => (
            <Stack
              key={index.name}
              direction={{ xs: "column", md: "row" }}
              spacing={{ xs: 4, md: 5 }}
              sx={{
                alignItems: "flex-start",
              }}
            >
              <Box sx={{ ml: "2rem" }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontSize: "0.9rem",
                    color: "#373737",
                    fontWeight: 500,
                    opacity: 0.9,
                  }}
                >
                  {index.name}
                </Typography>
                <Stack direction="row" sx={{ alignItems: "center" }}>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontSize: "0.9rem",
                      color: index.isDown ? "#DF514C" : "#4caf50",
                      fontWeight: 600,
                      mr: 0.5,
                    }}
                  >
                    {index.price}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#373737",
                      opacity: 0.8,
                      fontSize: "0.7rem",
                    }}
                  >
                    {index.change}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#373737",
                      opacity: 0.8,
                      fontSize: "0.8rem",
                    }}
                  >
                    {index.percent}
                  </Typography>
                </Stack>
              </Box>
            </Stack>
          ))}
        </Stack>
        <Box
          component="img"
          src={KiteLogo}
          alt="Kite Logo"
          sx={{
            width: "auto",
            display: "block",
            height: "1.2rem",
            ml: 2,
            mr: 7,
          }}
        />
        <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
          <IconButton
            size="large"
            aria-label="account of current user"
            aria-controls="menu-appbar"
            aria-haspopup="true"
            onClick={handleOpenNavMenu}
            sx={{ color: "#454545" }}
          >
            <MenuIcon />
          </IconButton>
          <Menu
            id="menu-appbar"
            anchorEl={anchorElNav}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "left",
            }}
            keepMounted
            transformOrigin={{
              vertical: "top",
              horizontal: "left",
            }}
            open={Boolean(anchorElNav)}
            onClose={handleCloseNavMenu}
            sx={{ display: { xs: "block", md: "none" } }}
          >
            {navItems.map((item) => (
              <MenuItem
                key={item.label}
                component={NavLink}
                to={item.path}
                end={item.path === "/"}
                onClick={handleCloseNavMenu}
                sx={{
                  color: "#454545",
                  "&.active": {
                    color: "#DF514C",
                    fontWeight: 500,
                  },
                }}
              >
                <Typography sx={{ textAlign: "center" }}>
                  {item.label}
                </Typography>
              </MenuItem>
            ))}
          </Menu>
        </Box>
        <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" }, gap: 2 }}>
          {navItems.map((item) => (
            <Button
              key={item.label}
              component={NavLink}
              to={item.path}
              end={item.path === "/"}
              onClick={handleCloseNavMenu}
              sx={{
                my: 2,
                color: "#454545",
                textTransform: "none",
                fontSize: "1rem",
                fontWeight: 400,
                "&:hover, &.active": {
                  color: "#DF514C",
                  backgroundColor: "transparent",
                  fontWeight: 500,
                },
              }}
            >
              {item.label}
            </Button>
          ))}
        </Box>
        <NotificationsOutlinedIcon
          sx={{
            color: "#454545",
            mr: "2rem",
            "&:hover": {
              color: "#DF514C",
            },
          }}
        />
        <Box sx={{ flexGrow: 0 }}>
          <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }} disableRipple>
            <Avatar
              alt="Profile Icon"
              src={ProfileIcon}
              sx={{
                width: "1.3rem",
                display: "block",
                height: "1.3rem",
                mr: "0.5rem",
              }}
            />
            <Typography
              variant="h6"
              sx={{
                fontSize: "1rem",
                color: "#343434",
                fontWeight: 400,
                mr: 2,
                "&:hover": {
                  color: "#DF514C",
                },
              }}
            >
              {localStorage.getItem("userName") || "Username"}
            </Typography>
          </IconButton>
          <Menu
            sx={{ mt: "45px" }}
            id="menu-user"
            anchorEl={anchorElUser}
            anchorOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            keepMounted
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            open={Boolean(anchorElUser)}
            onClose={handleCloseUserMenu}
          >
            {settings.map((setting) => (
              <MenuItem
                key={setting.title}
                onClick={() => {
                  handleCloseUserMenu();
                  if (setting.title === "Logout") {
                    handleLogout();
                  }
                }}
                sx={{ gap: 1.5 }}
              >
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    backgroundColor: "#f2f7fd",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#343434",
                  }}
                >
                  {setting.icon}
                </Box>
                <Typography sx={{ textAlign: "center", color: "#343434" }}>
                  {setting.title}
                </Typography>
              </MenuItem>
            ))}
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
