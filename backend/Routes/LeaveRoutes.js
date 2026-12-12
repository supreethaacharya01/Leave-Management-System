
const express = require("express");
const router = express.Router();

const { ApplyLeave, GetLeaveHistory , GetAllLeaves,  UpdateLeaveStatus, GetLeaveBalance, GetDashboardStats} = require("../Controller/LeaveController");
const { authuser, isAdmin } = require("../Middleware/Authuser");

// Apply Leave
router.post("/Apply", authuser, ApplyLeave);

// Get Employee Leave History
router.get("/History", authuser, GetLeaveHistory);

// Admin - View All Leave Applications
router.get("/All", authuser, isAdmin, GetAllLeaves);


// Admin - Approve or Reject Leave
router.put(
  "/UpdateStatus/:leaveId",
  authuser,
  isAdmin,
  UpdateLeaveStatus
);

// Employee - View Leave Balance
router.get("/Balance", authuser, GetLeaveBalance);


// Admin - Dashboard Statistics
router.get("/Dashboard", authuser, isAdmin, GetDashboardStats);
module.exports = router;
