
const express = require("express");

const {
    register,
    login,
    logout,
    getMe
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

const validate = require("../middleware/validate");

const {
    registerValidator,
    loginValidator
} = require("../validators/authValidator");

const router = express.Router();

// Register
router.post(
    "/register",
    registerValidator,
    validate,
    register
);

// Login
router.post(
    "/login",
    loginValidator,
    validate,
    login
);

// Logout
router.post("/logout", logout);

// Get logged-in user
router.get("/me", protect, getMe);

module.exports = router;
