
const express = require("express");

const router = express.Router();

// Controllers
const {
    createProject,
    getProjects,
    getProjectById,
    updateProject,
    deleteProject
} = require("../controllers/projectController");

// Validators
const {
    createProjectValidator,
    updateProjectValidator,
    projectIdValidator
} = require("../validators/projectValidator");

// Middleware
const validate = require("../middleware/validate");
const { protect } = require("../middleware/authMiddleware");

// Create a new project
router.post(
    "/",
    protect,
    createProjectValidator,
    validate,
    createProject
);

// Get all projects
router.get(
    "/",
    protect,
    getProjects
);

// Get a single project
router.get(
    "/:id",
    protect,
    projectIdValidator,
    validate,
    getProjectById
);

// Update a project
router.put(
    "/:id",
    protect,
    updateProjectValidator,
    validate,
    updateProject
);

// Delete a project
router.delete(
    "/:id",
    protect,
    projectIdValidator,
    validate,
    deleteProject
);

module.exports = router;
