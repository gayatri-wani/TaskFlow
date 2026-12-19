
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, ListTodo, Pencil, Trash2, X, ArrowLeft } from "lucide-react";
import api from "../api/axios";

const getData = (response) => response.data?.data ?? response.data;

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("");

    const emptyForm = {
        title: "",
        description: "",
        project: "",
        status: "To Do",
        priority: "Medium",
        dueDate: ""
    };

    const [form, setForm] = useState(emptyForm);

    const loadData = async () => {
        try {
            setLoading(true);
            setError("");

            const [taskResponse, projectResponse] = await Promise.all([
                api.get("/tasks"),
                api.get("/projects")
            ]);

            const taskData = getData(taskResponse);
            const projectData = getData(projectResponse);

            setTasks(
                Array.isArray(taskData)
                    ? taskData
                    : taskData?.tasks || []
            );

            setProjects(
                Array.isArray(projectData)
                    ? projectData
                    : projectData?.projects || []
            );
        } catch (err) {
            setError(err.response?.data?.message || "Unable to load tasks.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const resetForm = () => {
        setForm(emptyForm);
        setEditingId(null);
        setShowForm(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const payload = {
                ...form,
                dueDate: form.dueDate || null
            };

            if (editingId) {
                await api.put(`/tasks/${editingId}`, payload);
            } else {
                await api.post("/tasks", payload);
            }

            resetForm();
            await loadData();
        } catch (err) {
            setError(err.response?.data?.message || "Unable to save task.");
        }
    };

    const handleEdit = (task) => {
        setForm({
            title: task.title || "",
            description: task.description || "",
            project: task.project?._id || task.project || "",
            status: task.status || "To Do",
            priority: task.priority || "Medium",
            dueDate: task.dueDate ? task.dueDate.slice(0, 10) : ""
        });

        setEditingId(task._id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) return;

        try {
            await api.delete(`/tasks/${id}`);
            await loadData();
        } catch (err) {
            setError(err.response?.data?.message || "Unable to delete task.");
        }
    };

    const filteredTasks = tasks.filter((task) => {
        const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = !statusFilter || task.status === statusFilter;
        const matchesPriority = !priorityFilter || task.priority === priorityFilter;

        return matchesSearch && matchesStatus && matchesPriority;
    });

    return (
        <div className="management-page">
            <header className="management-header">
                <div>
                    <Link to="/dashboard" className="back-link">
                        <ArrowLeft size={16} /> Dashboard
                    </Link>
                    <h1>My Tasks</h1>
                    <p>Manage and track your work.</p>
                </div>

                <button
                    className="primary-button"
                    onClick={() => {
                        resetForm();
                        setShowForm(true);
                    }}
                    disabled={projects.length === 0}
                >
                    <Plus size={18} /> New Task
                </button>
            </header>

            {error && <div className="management-error">{error}</div>}

            {projects.length === 0 && !loading && (
                <div className="management-error">
                    Create a project first before adding tasks.{" "}
                    <Link to="/projects">Go to Projects</Link>
                </div>
            )}

            {showForm && (
                <div className="form-panel">
                    <div className="form-panel-heading">
                        <h2>{editingId ? "Edit Task" : "Create Task"}</h2>
                        <button className="icon-button" onClick={resetForm}>
                            <X size={20} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="management-form">
                        <label>Task Title</label>
                        <input
                            value={form.title}
                            onChange={(e) => setForm({ ...form, title: e.target.value })}
                            placeholder="Enter task title"
                            minLength={2}
                            maxLength={150}
                            required
                        />

                        <label>Description</label>
                        <textarea
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                            placeholder="Task description"
                            rows={3}
                        />

                        <label>Project</label>
                        <select
                            value={form.project}
                            onChange={(e) => setForm({ ...form, project: e.target.value })}
                            required
                        >
                            <option value="">Select a project</option>
                            {projects.map((project) => (
                                <option key={project._id} value={project._id}>
                                    {project.name}
                                </option>
                            ))}
                        </select>

                        <div className="form-two-columns">
                            <div>
                                <label>Status</label>
                                <select
                                    value={form.status}
                                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                                >
                                    <option>To Do</option>
                                    <option>In Progress</option>
                                    <option>Completed</option>
                                </select>
                            </div>

                            <div>
                                <label>Priority</label>
                                <select
                                    value={form.priority}
                                    onChange={(e) => setForm({ ...form, priority: e.target.value })}
                                >
                                    <option>Low</option>
                                    <option>Medium</option>
                                    <option>High</option>
                                </select>
                            </div>
                        </div>

                        <label>Due Date</label>
                        <input
                            type="date"
                            value={form.dueDate}
                            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                        />

                        <div className="form-actions">
                            <button type="button" className="secondary-button" onClick={resetForm}>
                                Cancel
                            </button>
                            <button type="submit" className="primary-button">
                                {editingId ? "Save Changes" : "Create Task"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="management-toolbar task-toolbar">
                <input
                    type="search"
                    placeholder="Search tasks..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="">All Statuses</option>
                    <option>To Do</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                </select>

                <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
                    <option value="">All Priorities</option>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>
            </div>

            {loading ? (
                <p className="management-empty">Loading tasks...</p>
            ) : filteredTasks.length === 0 ? (
                <div className="management-empty">
                    <ListTodo size={40} />
                    <h3>No tasks found</h3>
                    <p>Create a task or change your filters.</p>
                </div>
            ) : (
                <div className="task-list">
                    {filteredTasks.map((task) => (
                        <article className="task-card" key={task._id}>
                            <div className="task-card-main">
                                <div className="task-card-icon">
                                    <ListTodo size={20} />
                                </div>

                                <div className="task-card-details">
                                    <h3>{task.title}</h3>
                                    <p>{task.description || "No description"}</p>
                                    <span className="task-project">
                                        Project: {task.project?.name || projects.find(p => p._id === task.project)?.name || "Project"}
                                    </span>
                                </div>
                            </div>

                            <div className="task-card-meta">
                                <span className={`status-badge ${task.status === "Completed" ? "completed" : task.status === "In Progress" ? "progress" : "todo"}`}>
                                    {task.status}
                                </span>

                                <span className={`priority-badge ${task.priority?.toLowerCase()}`}>
                                    {task.priority}
                                </span>

                                {task.dueDate && (
                                    <span className="task-due">
                                        Due: {new Date(task.dueDate).toLocaleDateString()}
                                    </span>
                                )}

                                <div className="project-actions">
                                    <button title="Edit" onClick={() => handleEdit(task)}>
                                        <Pencil size={17} />
                                    </button>
                                    <button title="Delete" onClick={() => handleDelete(task._id)}>
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Tasks;
