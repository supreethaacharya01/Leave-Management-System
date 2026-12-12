
const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    department: {
      type: String,
      default: ""
    },

    role: {
      type: String,
      enum: ["employee", "admin"],
      default: "employee"
    },

    totalLeave: {
      type: Number,
      default: 12
    },

    usedLeave: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", UserSchema);
