
const express = require("express");

const {
    getDashboardStats
} = require("../controllers/dashboardController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Dashboard routes require authentication
router.use(protect);

// Get dashboard statistics
router.get("/stats", getDashboardStats);

module.exports = router;
