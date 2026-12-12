
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { AppProvider } from "@toolpad/core/AppProvider";
import { DashboardLayout } from "@toolpad/core/DashboardLayout";
import { createTheme } from "@mui/material/styles";
import { Box, Typography, Button } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import DescriptionIcon from "@mui/icons-material/Description";
import LogoutIcon from "@mui/icons-material/Logout";
import LeaveApplications from "./LeaveApplication";

const theme = createTheme();

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const router = {
    pathname: location.pathname,
    searchParams: new URLSearchParams(location.search),
    navigate: (url) => navigate(url),
  };

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");
    navigate("/login");
  };

  const navigation = [
    {
      segment: "admin",
      title: "Home",
      icon: <HomeIcon />,
    },
    {
      segment: "admin/leaves",
      title: "Leave Applications",
      icon: <DescriptionIcon />,
    },
  ];

  return (
    <AppProvider
      navigation={navigation}
      router={router}
      theme={theme}
      branding={{
        title: "Leave Management System",
      }}
    >
      <DashboardLayout>
        {location.pathname === "/admin/leaves" ? (
          <LeaveApplications />
        ) : (
          <Box sx={{ p: 4 }}>
            <Typography variant="h4" fontWeight="bold">
              Welcome, Admin 👋
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Manage your team's leave requests.
            </Typography>

            <Button
              variant="contained"
              color="error"
              startIcon={<LogoutIcon />}
              onClick={handleLogout}
              sx={{ mt: 3 }}
            >
              Logout
            </Button>
          </Box>
        )}
      </DashboardLayout>
    </AppProvider>
  );
}
