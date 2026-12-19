
const express = require("express");

const {
    createTask,
    getTasks,
    getTask,
    updateTask,
    deleteTask
} = require("../controllers/taskController");

const { protect } = require("../middleware/authMiddleware");

const validate = require("../middleware/validate");

const {
    createTaskValidator,
    updateTaskValidator,
    taskIdValidator,
    getTasksValidator
} = require("../validators/taskValidator");

const router = express.Router();

router.use(protect);

router.post("/", createTaskValidator, validate, createTask);
router.get("/", getTasksValidator, validate, getTasks);
router.get("/:id", taskIdValidator, validate, getTask);
router.put("/:id", updateTaskValidator, validate, updateTask);
router.delete("/:id", taskIdValidator, validate, deleteTask);

module.exports = router;
