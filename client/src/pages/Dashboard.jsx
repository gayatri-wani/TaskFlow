
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    FolderKanban,
    ListTodo,
    CheckCircle2,
    Clock,
    AlertCircle,
    Plus,
    LogOut,
    ArrowRight,
    Menu,
    X
} from "lucide-react";

import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [stats, setStats] = useState({
        totalProjects: 0,
        totalTasks: 0,
        todoTasks: 0,
        inProgressTasks: 0,
        completedTasks: 0,
        highPriorityTasks: 0,
        overdueTasks: 0
    });

    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        loadDashboard();
    }, []);

    const getPayload = (response) => {
        return response.data?.data ?? response.data;
    };

    const loadDashboard = async () => {
        try {
            setLoading(true);
            setError("");

            const [statsResponse, projectsResponse, tasksResponse] =
                await Promise.all([
                    api.get("/dashboard/stats"),
                    api.get("/projects"),
                    api.get("/tasks")
                ]);

            const statsData = getPayload(statsResponse);
            const projectsData = getPayload(projectsResponse);
            const tasksData = getPayload(tasksResponse);

            setStats((previous) => ({
                ...previous,
                ...(statsData?.stats || statsData)
            }));

            setProjects(
                Array.isArray(projectsData)
                    ? projectsData
                    : projectsData?.projects || []
            );

            setTasks(
                Array.isArray(tasksData)
                    ? tasksData
                    : tasksData?.tasks || []
            );

        } catch (err) {
            console.error("Dashboard loading error:", err);
            setError(
                err.response?.data?.message ||
                "Unable to load dashboard information."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        await logout();
        navigate("/login");
    };

    const statCards = [
        {
            title: "Total Projects",
            value: stats.totalProjects,
            icon: FolderKanban,
            color: "blue"
        },
        {
            title: "Total Tasks",
            value: stats.totalTasks,
            icon: ListTodo,
            color: "purple"
        },
        {
            title: "In Progress",
            value: stats.inProgressTasks,
            icon: Clock,
            color: "orange"
        },
        {
            title: "Completed",
            value: stats.completedTasks,
            icon: CheckCircle2,
            color: "green"
        }
    ];

    return (
        <div className="app-layout">
            <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
                <div className="sidebar-brand">
                    <div className="brand-icon">T</div>
                    <span>TaskFlow</span>
                    <button
                        className="mobile-close"
                        onClick={() => setMenuOpen(false)}
                    >
                        <X size={20} />
                    </button>
                </div>

                <p className="sidebar-label">WORKSPACE</p>

                <nav className="sidebar-nav">
                    <Link
                        to="/dashboard"
                        className="nav-link active"
                        onClick={() => setMenuOpen(false)}
                    >
                        <LayoutDashboard size={19} />
                        Dashboard
                    </Link>

                    <Link
                        to="/projects"
                        className="nav-link"
                        onClick={() => setMenuOpen(false)}
                    >
                        <FolderKanban size={19} />
                        Projects
                    </Link>

                    <Link
                        to="/tasks"
                        className="nav-link"
                        onClick={() => setMenuOpen(false)}
                    >
                        <ListTodo size={19} />
                        Tasks
                    </Link>
                </nav>

                <div className="sidebar-bottom">
                    <div className="user-profile">
                        <div className="user-avatar">
                            {user?.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                        <div className="user-info">
                            <strong>{user?.name || "User"}</strong>
                            <span>{user?.email || ""}</span>
                        </div>
                    </div>

                    <button className="logout-button" onClick={handleLogout}>
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>
            </aside>

            {menuOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setMenuOpen(false)}
                />
            )}

            <main className="main-content">
                <header className="topbar">
                    <button
                        className="mobile-menu"
                        onClick={() => setMenuOpen(true)}
                    >
                        <Menu size={22} />
                    </button>

                    <div>
                        <h2>Dashboard</h2>
                        <p>Overview of your workspace</p>
                    </div>

                    <Link to="/projects" className="primary-button">
                        <Plus size={18} />
                        New Project
                    </Link>
                </header>

                <section className="welcome-section">
                    <div>
                        <h1>Welcome back, {user?.name || "User"}! 👋</h1>
                        <p>Here's what's happening with your projects today.</p>
                    </div>
                </section>

                {error && (
                    <div className="error-message">
                        {error}
                        <button onClick={loadDashboard}>Retry</button>
                    </div>
                )}

                <section className="stats-grid">
                    {statCards.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div className="stat-card" key={item.title}>
                                <div className={`stat-icon ${item.color}`}>
                                    <Icon size={22} />
                                </div>
                                <div>
                                    <p>{item.title}</p>
                                    <h2>
                                        {loading ? "..." : item.value ?? 0}
                                    </h2>
                                </div>
                            </div>
                        );
                    })}
                </section>

                <section className="extra-stats">
                    <div className="mini-stat">
                        <Clock size={19} />
                        <span>To Do</span>
                        <strong>{loading ? "..." : stats.todoTasks ?? 0}</strong>
                    </div>

                    <div className="mini-stat">
                        <AlertCircle size={19} />
                        <span>High Priority</span>
                        <strong>{loading ? "..." : stats.highPriorityTasks ?? 0}</strong>
                    </div>

                    <div className="mini-stat">
                        <AlertCircle size={19} />
                        <span>Overdue</span>
                        <strong>{loading ? "..." : stats.overdueTasks ?? 0}</strong>
                    </div>
                </section>

                <div className="dashboard-columns">
                    <section className="content-card">
                        <div className="section-heading">
                            <div>
                                <h3>Recent Projects</h3>
                                <p>Your latest projects</p>
                            </div>
                            <Link to="/projects" className="view-all">
                                View all <ArrowRight size={16} />
                            </Link>
                        </div>

                        {loading ? (
                            <p className="empty-state">Loading projects...</p>
                        ) : projects.length === 0 ? (
                            <div className="empty-state">
                                <FolderKanban size={32} />
                                <p>No projects yet.</p>
                                <Link to="/projects">Create your first project</Link>
                            </div>
                        ) : (
                            <div className="recent-list">
                                {projects.slice(0, 5).map((project) => (
                                    <div className="recent-item" key={project._id}>
                                        <div className="recent-icon">
                                            <FolderKanban size={19} />
                                        </div>
                                        <div className="recent-details">
                                            <strong>{project.name}</strong>
                                            <span>
                                                {project.description || "No description"}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>

                    <section className="content-card">
                        <div className="section-heading">
                            <div>
                                <h3>Recent Tasks</h3>
                                <p>Your latest tasks</p>
                            </div>
                            <Link to="/tasks" className="view-all">
                                View all <ArrowRight size={16} />
                            </Link>
                        </div>

                        {loading ? (
                            <p className="empty-state">Loading tasks...</p>
                        ) : tasks.length === 0 ? (
                            <div className="empty-state">
                                <ListTodo size={32} />
                                <p>No tasks yet.</p>
                                <Link to="/tasks">Create your first task</Link>
                            </div>
                        ) : (
                            <div className="recent-list">
                                {tasks.slice(0, 5).map((task) => (
                                    <div className="recent-item" key={task._id}>
                                        <div className="recent-icon task-icon">
                                            <ListTodo size={19} />
                                        </div>
                                        <div className="recent-details">
                                            <strong>{task.title}</strong>
                                            <span>
                                                {task.status} · {task.priority} priority
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
