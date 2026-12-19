
const Project = require("../models/Project");
const Task = require("../models/Task");

const getDashboardStats = async (userId) => {
    // Start of today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Run database queries simultaneously
    const [
        totalProjects,
        totalTasks,
        todoTasks,
        inProgressTasks,
        completedTasks,
        highPriorityTasks,
        overdueTasks
    ] = await Promise.all([
        Project.countDocuments({ owner: userId }),

        Task.countDocuments({ owner: userId }),

        Task.countDocuments({
            owner: userId,
            status: "To Do"
        }),

        Task.countDocuments({
            owner: userId,
            status: "In Progress"
        }),

        Task.countDocuments({
            owner: userId,
            status: "Completed"
        }),

        Task.countDocuments({
            owner: userId,
            priority: "High",
            status: { $ne: "Completed" }
        }),

        Task.countDocuments({
            owner: userId,
            dueDate: { $lt: today, $ne: null },
            status: { $ne: "Completed" }
        })
    ]);

    return {
        totalProjects,
        totalTasks,
        todoTasks,
        inProgressTasks,
        completedTasks,
        highPriorityTasks,
        overdueTasks
    };
};

module.exports = {
    getDashboardStats
};
