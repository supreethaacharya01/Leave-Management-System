
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Paper,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip
} from "@mui/material";

export default function LeaveHistry() {
  const navigate = useNavigate();
  const [leaves, setLeaves] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const getLeaveHistory = async () => {
      try {
        const token = localStorage.getItem("userToken");

        const response = await axios.get(
          "https://leave-management-backend-44ja.onrender.com/api/leave/History",
          {
            headers: {
              "auth-token": token
            }
          }
        );

        setLeaves(response.data.leaves || []);
      } catch (error) {
        setMessage(
          error.response?.data?.message || "Unable to load leave history"
        );
      }
    };

    getLeaveHistory();
  }, []);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" mb={3}>
        Leave History
      </Typography>

      <Paper elevation={3} sx={{ p: 2 }}>
        {message && (
          <Typography color="error" mb={2}>
            {message}
          </Typography>
        )}

        {leaves.length === 0 ? (
          <Typography>No leave applications found.</Typography>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Leave Type</TableCell>
                  <TableCell>From Date</TableCell>
                  <TableCell>To Date</TableCell>
                  <TableCell>Total Days</TableCell>
                  <TableCell>Reason</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {leaves.map((leave) => (
                  <TableRow key={leave._id}>
                    <TableCell>{leave.leaveType}</TableCell>
                    <TableCell>
                      {new Date(leave.fromDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      {new Date(leave.toDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>{leave.totalDays}</TableCell>
                    <TableCell>{leave.reason}</TableCell>
                    <TableCell>
                      <Chip
                        label={leave.status}
                        color={
                          leave.status === "Approved"
                            ? "success"
                            : leave.status === "Rejected"
                            ? "error"
                            : "warning"
                        }
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        <Button
          variant="contained"
          sx={{ mt: 3 }}
          onClick={() => navigate("/employee")}
        >
          Back to Dashboard
        </Button>
      </Paper>
    </Box>
  );
}

