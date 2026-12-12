
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const ConnectToMongo = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/user", require("./Routes/UserRoutes"));
app.use("/api/leave", require("./Routes/LeaveRoutes"));


const PORT = process.env.PORT || 7002;

ConnectToMongo()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(() => {
    console.log("Server not started because database connection failed.");
  });
