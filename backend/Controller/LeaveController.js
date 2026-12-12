
const Leave = require("../Model/LeaveModel");
const User = require("../Model/UserModel");

// Apply Leave
const ApplyLeave = async (req, res) => {
  try {
    const { leaveType, fromDate, toDate, reason } = req.body;

    // Check required fields
    if (!leaveType || !fromDate || !toDate || !reason) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields"
      });
    }

    // Convert dates
    const startDate = new Date(fromDate);
    const endDate = new Date(toDate);

    // Validate dates
    if (
      isNaN(startDate.getTime()) ||
      isNaN(endDate.getTime()) ||
      endDate < startDate
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter valid leave dates"
      });
    }

    // Calculate total leave days (inclusive)
    const totalDays =
      Math.floor(
        (Date.UTC(endDate.getUTCFullYear(), endDate.getUTCMonth(), endDate.getUTCDate()) -
        Date.UTC(startDate.getUTCFullYear(), startDate.getUTCMonth(), startDate.getUTCDate())) /
        (1000 * 60 * 60 * 24)
      ) + 1;

    // Create leave application
    const newLeave = new Leave({
      userId: req.userId,
      leaveType,
      fromDate: startDate,
      toDate: endDate,
      totalDays,
      reason
    });

    await newLeave.save();

    res.status(201).json({
      success: true,
      message: "Leave applied successfully",
      leave: newLeave
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get Employee Leave History
const GetLeaveHistory = async (req, res) => {
  try {
    const leaves = await Leave.find({
      userId: req.userId
    }).sort({ appliedDate: -1 });

    res.status(200).json({
      success: true,
      message: "Leave history fetched successfully",
      leaves
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Admin - Get All Leave Applications
const GetAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find()
      .populate("userId", "name email department")
      .sort({ appliedDate: -1 });

    res.status(200).json({
      success: true,
      message: "All leave applications fetched successfully",
      leaves
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Admin - Approve or Reject Leave
const UpdateLeaveStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { leaveId } = req.params;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid leave status"
      });
    }

    const leave = await Leave.findById(leaveId);

    if (!leave) {
      return res.status(404).json({
        success: false,
        message: "Leave application not found"
      });
    }

    if (leave.status !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "Leave has already been processed"
      });
    }

    if (status === "Approved") {
      const user = await User.findById(leave.userId);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "Employee not found"
        });
      }

      if (user.usedLeave + leave.totalDays > user.totalLeave) {
        return res.status(400).json({
          success: false,
          message: "Insufficient leave balance"
        });
      }

      user.usedLeave += leave.totalDays;
      await user.save();
    }

    leave.status = status;
    await leave.save();

    res.status(200).json({
      success: true,
      message: `Leave ${status.toLowerCase()} successfully`,
      leave
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Employee - View Leave Balance
const GetLeaveBalance = async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Employee not found"
      });
    }

    const remainingLeave = user.totalLeave - user.usedLeave;

    res.status(200).json({
      success: true,
      totalLeave: user.totalLeave,
      usedLeave: user.usedLeave,
      remainingLeave
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Admin - Dashboard Statistics
const GetDashboardStats = async (req, res) => {
  try {
    const totalEmployees = await User.countDocuments({
      role: "employee"
    });

    const totalLeaves = await Leave.countDocuments();

    const pendingLeaves = await Leave.countDocuments({
      status: "Pending"
    });

    const approvedLeaves = await Leave.countDocuments({
      status: "Approved"
    });

    const rejectedLeaves = await Leave.countDocuments({
      status: "Rejected"
    });

    res.status(200).json({
      success: true,
      dashboard: {
        totalEmployees,
        totalLeaves,
        pendingLeaves,
        approvedLeaves,
        rejectedLeaves
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { ApplyLeave, GetLeaveHistory, GetAllLeaves , UpdateLeaveStatus, GetLeaveBalance,GetDashboardStats };
