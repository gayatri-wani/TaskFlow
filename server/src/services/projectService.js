
const Project = require("../models/Project");
const Task = require("../models/Task");

// Create a project
const createProject = async (projectData, userId) => {
    const project = await Project.create({
        name: projectData.name,
        description: projectData.description || "",
        owner: userId
    });

    return project;
};

// Get all projects belonging to a user
const getProjects = async (userId) => {
    return await Project.find({ owner: userId })
        .sort({ createdAt: -1 });
};

// Get one project belonging to a user
const getProjectById = async (projectId, userId) => {
    return await Project.findOne({
        _id: projectId,
        owner: userId
    });
};

// Update a project
const updateProject = async (projectId, userId, updateData) => {
    return await Project.findOneAndUpdate(
        {
            _id: projectId,
            owner: userId
        },
        {
            $set: updateData
        },
        {
            new: true,
            runValidators: true
        }
    );
};

// Delete a project and its tasks
const deleteProject = async (projectId, userId) => {
    const project = await Project.findOneAndDelete({
        _id: projectId,
        owner: userId
    });

    if (!project) {
        return null;
    }

    // Remove tasks that belong to this project and user
    await Task.deleteMany({
        project: projectId,
        owner: userId
    });

    return project;
};

module.exports = {
    createProject,
    getProjects,
    getProjectById,
    updateProject,
    deleteProject
};
