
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

export default function LeaveApplications() {
  const navigate = useNavigate();

  const [leaves, setLeaves] = useState([]);
  const [message, setMessage] = useState("");

  const getAllLeaves = async () => {
    try {
      const token = localStorage.getItem("userToken");

      const response = await axios.get(
        "https://leave-management-backend-44ja.onrender.com/api/leave/All",
        {
          headers: {
            "auth-token": token
          }
        }
      );

      setLeaves(response.data.leaves || []);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to load leave applications"
      );
    }
  };

  useEffect(() => {
    getAllLeaves();
  }, []);

  const updateStatus = async (leaveId, status) => {
    try {
      const token = localStorage.getItem("userToken");

      await axios.put(
        `https://leave-management-backend-44ja.onrender.com/api/leave/UpdateStatus/${leaveId}`,
        { status },
        {
          headers: {
            "auth-token": token
          }
        }
      );

      setMessage(`Leave ${status.toLowerCase()} successfully`);
      getAllLeaves();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to update leave status"
      );
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" mb={3}>
        Leave Applications
      </Typography>

      <Paper elevation={3} sx={{ p: 2 }}>
        {message && (
          <Typography mb={2} color="primary">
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
                  <TableCell>Employee</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Leave Type</TableCell>
                  <TableCell>From</TableCell>
                  <TableCell>To</TableCell>
                  <TableCell>Days</TableCell>
                  <TableCell>Reason</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {leaves.map((leave) => (
                  <TableRow key={leave._id}>
                    <TableCell>{leave.userId?.name}</TableCell>
                    <TableCell>{leave.userId?.email}</TableCell>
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

                    <TableCell>
                      {leave.status === "Pending" && (
                        <Box sx={{ display: "flex", gap: 1 }}>
                          <Button
                            size="small"
                            color="success"
                            variant="contained"
                            onClick={() =>
                              updateStatus(leave._id, "Approved")
                            }
                          >
                            Approve
                          </Button>

                          <Button
                            size="small"
                            color="error"
                            variant="contained"
                            onClick={() =>
                              updateStatus(leave._id, "Rejected")
                            }
                          >
                            Reject
                          </Button>
                        </Box>
                      )}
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
          onClick={() => navigate("/admin")}
        >
          Back to Admin Dashboard
        </Button>
      </Paper>
    </Box>
  );
}
