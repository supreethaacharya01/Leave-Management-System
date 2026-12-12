
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem
} from "@mui/material";

export default function ApplyLeave() {
  const navigate = useNavigate();

  const [leaveData, setLeaveData] = useState({
    leaveType: "Casual",
    fromDate: "",
    toDate: "",
    reason: ""
  });

  

  const handleChange = (e) => {
    setLeaveData({
      ...leaveData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("userToken");

      const response = await axios.post(
        "https://leave-management-backend-44ja.onrender.com/api/leave/Apply",
        leaveData,
        {
          headers: {
            "auth-token": token
          }
        }
      );

      Swal.fire("Success", "Leave applied successfully!", "success");

      setLeaveData({
        leaveType: "Casual",
        fromDate: "",
        toDate: "",
        reason: ""
      });

    } catch (error) {
      Swal.fire("Error", error.response?.data?.message || "Unable to apply for leave", "error");
    }
  };

  return (
    <Box sx={{ p: 4, backgroundColor: "#f3f4f6", minHeight: "100vh" }}>
      <Paper elevation={3} sx={{ p: 4, maxWidth: 500, mx: "auto" }}>
        <Typography variant="h4" mb={3}>
          Apply for Leave
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            select
            fullWidth
            label="Leave Type"
            name="leaveType"
            value={leaveData.leaveType}
            onChange={handleChange}
            margin="normal"
          >
            <MenuItem value="Casual">Casual Leave</MenuItem>
            <MenuItem value="Sick">Sick Leave</MenuItem>
            <MenuItem value="Vacation">Vacation Leave</MenuItem>
            <MenuItem value="Other">Other</MenuItem>
          </TextField>

          <TextField
            fullWidth
            type="date"
            label="From Date"
            name="fromDate"
            value={leaveData.fromDate}
            onChange={handleChange}
            margin="normal"
            InputLabelProps={{ shrink: true }}
            required
          />

          <TextField
            fullWidth
            type="date"
            label="To Date"
            name="toDate"
            value={leaveData.toDate}
            onChange={handleChange}
            margin="normal"
            InputLabelProps={{ shrink: true }}
            required
          />

          <TextField
            fullWidth
            multiline
            rows={3}
            label="Reason"
            name="reason"
            value={leaveData.reason}
            onChange={handleChange}
            margin="normal"
            required
          />

          

          <Button
            fullWidth
            type="submit"
            variant="contained"
            sx={{ mt: 3 }}
          >
            Submit Leave
          </Button>

          <Button
            fullWidth
            sx={{ mt: 1 }}
            onClick={() => navigate("/employee")}
          >
            Back to Dashboard
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
