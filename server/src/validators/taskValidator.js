
const { body, param, query } = require("express-validator");
const mongoose = require("mongoose");

const validObjectId = (value) =>
    mongoose.Types.ObjectId.isValid(value);

const createTaskValidator = [
    body("title")
        .trim()
        .notEmpty()
        .withMessage("Task title is required")
        .isLength({ min: 2, max: 150 })
        .withMessage("Title must be between 2 and 150 characters"),

    body("description")
        .optional()
        .trim()
        .isLength({ max: 1000 })
        .withMessage("Description cannot exceed 1000 characters"),

    body("project")
        .notEmpty()
        .withMessage("Project ID is required")
        .custom(validObjectId)
        .withMessage("Invalid project ID"),

    body("status")
        .optional()
        .isIn(["To Do", "In Progress", "Completed"])
        .withMessage("Invalid task status"),

    body("priority")
        .optional()
        .isIn(["Low", "Medium", "High"])
        .withMessage("Invalid task priority"),

    body("dueDate")
        .optional({ values: "null" })
        .isISO8601()
        .withMessage("Due date must be a valid date")
];

const updateTaskValidator = [
    param("id")
        .custom(validObjectId)
        .withMessage("Invalid task ID"),

    body("title")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Title cannot be empty")
        .isLength({ min: 2, max: 150 })
        .withMessage("Title must be between 2 and 150 characters"),

    body("description")
        .optional()
        .trim()
        .isLength({ max: 1000 })
        .withMessage("Description cannot exceed 1000 characters"),

    body("status")
        .optional()
        .isIn(["To Do", "In Progress", "Completed"])
        .withMessage("Invalid task status"),

    body("priority")
        .optional()
        .isIn(["Low", "Medium", "High"])
        .withMessage("Invalid task priority"),

    body("dueDate")
        .optional({ values: "null" })
        .isISO8601()
        .withMessage("Due date must be a valid date")
];

const taskIdValidator = [
    param("id")
        .custom(validObjectId)
        .withMessage("Invalid task ID")
];

const getTasksValidator = [
    query("project")
        .optional()
        .custom(validObjectId)
        .withMessage("Invalid project ID"),

    query("status")
        .optional()
        .isIn(["To Do", "In Progress", "Completed"])
        .withMessage("Invalid task status"),

    query("priority")
        .optional()
        .isIn(["Low", "Medium", "High"])
        .withMessage("Invalid task priority"),

    query("search")
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage("Search cannot exceed 100 characters")
];

module.exports = {
    createTaskValidator,
    updateTaskValidator,
    taskIdValidator,
    getTasksValidator
};
