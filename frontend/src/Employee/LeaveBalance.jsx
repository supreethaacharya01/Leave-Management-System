
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Paper,
  Typography,
  Button
} from "@mui/material";

export default function LeaveBalance() {
  const navigate = useNavigate();

  const [balance, setBalance] = useState({
    totalLeave: 0,
    usedLeave: 0,
    remainingLeave: 0
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    const getLeaveBalance = async () => {
      try {
        const token = localStorage.getItem("userToken");

        const response = await axios.get(
          "https://leave-management-backend-44ja.onrender.com/api/leave/Balance",
          {
            headers: {
              "auth-token": token
            }
          }
        );

        setBalance(response.data.balance || response.data);
      } catch (error) {
        setMessage(
          error.response?.data?.message || "Unable to load leave balance"
        );
      }
    };

    getLeaveBalance();
  }, []);

  return (
    <Box sx={{ p: 4, backgroundColor: "#f3f4f6", minHeight: "100vh" }}>
      <Typography variant="h4" mb={3}>
        My Leave Balance
      </Typography>

      {message && (
        <Typography color="error" mb={2}>
          {message}
        </Typography>
      )}

      <Box
        sx={{
          display: "flex",
          gap: 3,
          flexWrap: "wrap"
        }}
      >
        <Paper elevation={3} sx={{ p: 3, minWidth: 180 }}>
          <Typography color="text.secondary">
            Total Leave
          </Typography>
          <Typography variant="h3">
            {balance.totalLeave}
          </Typography>
        </Paper>

        <Paper elevation={3} sx={{ p: 3, minWidth: 180 }}>
          <Typography color="text.secondary">
            Used Leave
          </Typography>
          <Typography variant="h3" color="error">
            {balance.usedLeave}
          </Typography>
        </Paper>

        <Paper elevation={3} sx={{ p: 3, minWidth: 180 }}>
          <Typography color="text.secondary">
            Remaining Leave
          </Typography>
          <Typography variant="h3" color="success.main">
            {balance.remainingLeave}
          </Typography>
        </Paper>
      </Box>

      <Button
        variant="contained"
        sx={{ mt: 4 }}
        onClick={() => navigate("/employee")}
      >
        Back to Dashboard
      </Button>
    </Box>
  );
}
