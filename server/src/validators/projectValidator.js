
const { body, param } = require("express-validator");

const createProjectValidator = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Project name is required")
        .isLength({ min: 2, max: 100 })
        .withMessage("Project name must be between 2 and 100 characters"),

    body("description")
        .optional()
        .trim()
        .isLength({ max: 500 })
        .withMessage("Description cannot exceed 500 characters")
];

const updateProjectValidator = [
    param("id")
        .isMongoId()
        .withMessage("Invalid project ID"),

    body("name")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Project name cannot be empty")
        .isLength({ min: 2, max: 100 })
        .withMessage("Project name must be between 2 and 100 characters"),

    body("description")
        .optional()
        .trim()
        .isLength({ max: 500 })
        .withMessage("Description cannot exceed 500 characters")
];

const projectIdValidator = [
    param("id")
        .isMongoId()
        .withMessage("Invalid project ID")
];

module.exports = {
    createProjectValidator,
    updateProjectValidator,
    projectIdValidator
};
