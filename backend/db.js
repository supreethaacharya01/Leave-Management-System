const mongoose = require("mongoose");
require("dotenv").config();

const ConnectToMongo = async () => {
  try {
    await mongoose.connect(process.env.URI);
    console.log("MongoDB connected successfully!");
  } catch (error) {
    console.log("MongoDB connection failed:", error.message);
    throw error;
  }
};

module.exports = ConnectToMongo;
