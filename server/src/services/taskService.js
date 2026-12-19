
const Task = require("../models/Task");
const Project = require("../models/Project");

const createTask = async (taskData, userId) => {
    const project = await Project.findOne({
        _id: taskData.project,
        owner: userId
    });

    if (!project) {
        throw new Error("Project not found");
    }

    const task = await Task.create({
        title: taskData.title,
        description: taskData.description || "",
        project: taskData.project,
        status: taskData.status || "To Do",
        priority: taskData.priority || "Medium",
        dueDate: taskData.dueDate || null,
        owner: userId
    });

    return task;
};

const getTasks = async (userId, filters = {}) => {
    const query = {
        owner: userId
    };

    if (filters.project) {
        query.project = filters.project;
    }

    if (filters.status) {
        query.status = filters.status;
    }

    if (filters.priority) {
        query.priority = filters.priority;
    }

    if (filters.search) {
        query.title = {
            $regex: filters.search,
            $options: "i"
        };
    }

    return await Task.find(query)
        .populate("project", "name")
        .sort({ createdAt: -1 });
};

const getTaskById = async (taskId, userId) => {
    return await Task.findOne({
        _id: taskId,
        owner: userId
    }).populate("project", "name");
};

const updateTask = async (taskId, userId, updateData) => {
    return await Task.findOneAndUpdate(
        {
            _id: taskId,
            owner: userId
        },
        {
            $set: updateData
        },
        {
            new: true,
            runValidators: true
        }
    ).populate("project", "name");
};

const deleteTask = async (taskId, userId) => {
    return await Task.findOneAndDelete({
        _id: taskId,
        owner: userId
    });
};

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};
