
const jwt = require("jsonwebtoken");
require("dotenv").config();

// Authentication
const authuser = (req, res, next) => {
    try {
        const token = req.header("auth-token");

        if (!token) {
            return res.status(401).json({
                message: "No token provided"
            });
        }

        const userdata = jwt.verify(token, process.env.SECRET_KEY);

        req.userId = userdata.id;
        req.userRole = userdata.role;

        next();

    } catch (error) {
        res.status(401).json({
            message: "Invalid token"
        });
    }
};

// Admin Authentication
const isAdmin = (req, res, next) => {
    if (req.userRole === "admin") {
        next();
    } else {
        res.status(403).json({
            message: "Admin access only"
        });
    }
};

module.exports = { authuser, isAdmin };
