const express = require("express");
const cors = require("cors");

const app = express();

// Allow requests from our React frontend
app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:5173"
    })
);


app.use(express.json());

// Basic test route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to TaskFlow API!"
    });
});

module.exports = app;