
const projectService = require("../services/projectService");

// Create project
const createProject = async (req, res, next) => {
    try {
        const project = await projectService.createProject(
            req.body,
            req.user.id
        );

        return res.status(201).json({
            success: true,
            message: "Project created successfully",
            project
        });

    } catch (error) {
        next(error);
    }
};

// Get all projects
const getProjects = async (req, res, next) => {
    try {
        const projects = await projectService.getProjects(
            req.user.id
        );

        return res.status(200).json({
            success: true,
            count: projects.length,
            projects
        });

    } catch (error) {
        next(error);
    }
};

// Get a single project
const getProjectById = async (req, res, next) => {
    try {
        const project = await projectService.getProjectById(
            req.params.id,
            req.user.id
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        return res.status(200).json({
            success: true,
            project
        });

    } catch (error) {
        next(error);
    }
};

// Update project
const updateProject = async (req, res, next) => {
    try {
        const allowedFields = {};

        if (req.body.name !== undefined) {
            allowedFields.name = req.body.name;
        }

        if (req.body.description !== undefined) {
            allowedFields.description = req.body.description;
        }

        const project = await projectService.updateProject(
            req.params.id,
            req.user.id,
            allowedFields
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Project updated successfully",
            project
        });

    } catch (error) {
        next(error);
    }
};

// Delete project
const deleteProject = async (req, res, next) => {
    try {
        const project = await projectService.deleteProject(
            req.params.id,
            req.user.id
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Project and its tasks deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createProject,
    getProjects,
    getProjectById,
    updateProject,
    deleteProject
};
