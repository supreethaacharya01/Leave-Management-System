import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Paper, Typography, Button, AppBar, Toolbar } from "@mui/material";

export default function EmployeeDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");
    navigate("/login");
  };

  const cards = [
    { icon: "📝", title: "Apply Leave", text: "Send a new leave request", path: "/apply-leave" },
    { icon: "📅", title: "Leave History", text: "See your requests and status", path: "/leave-history" },
    { icon: "📊", title: "Leave Balance", text: "Check your remaining leave", path: "/leave-balance" }
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f4f6fa" }}>
      <AppBar position="static" sx={{ background: "linear-gradient(135deg, #667eea, #764ba2)" }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Leave Management System
          </Typography>
          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ maxWidth: 900, mx: "auto", p: 3 }}>
        <Typography variant="h4" fontWeight="bold" mt={3}>
          Welcome, {localStorage.getItem("userName")} 👋
        </Typography>
        <Typography color="text.secondary" mb={4}>
          What would you like to do today?
        </Typography>

        <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
          {cards.map((card) => (
            <Paper
              key={card.title}
              elevation={3}
              onClick={() => navigate(card.path)}
              sx={{
                flex: "1 1 220px",
                p: 4,
                textAlign: "center",
                borderRadius: 3,
                cursor: "pointer",
                transition: "0.3s",
                "&:hover": { transform: "translateY(-8px)", boxShadow: 8 }
              }}
            >
              <Typography variant="h3">{card.icon}</Typography>
              <Typography variant="h6" fontWeight="bold" mt={2}>
                {card.title}
              </Typography>
              <Typography color="text.secondary">{card.text}</Typography>
            </Paper>
          ))}
        </Box>
      </Box>
    </Box>
  );
}