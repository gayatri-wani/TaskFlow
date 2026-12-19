
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, FolderKanban, Pencil, Trash2, X, ArrowLeft } from "lucide-react";
import api from "../api/axios";

const getData = (response) => response.data?.data ?? response.data;

const getProjects = (data) => {
    if (Array.isArray(data)) return data;
    return data?.projects || [];
};

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        name: "",
        description: ""
    });

    const loadProjects = async () => {
        try {
            setLoading(true);
            const response = await api.get("/projects");
            setProjects(getProjects(getData(response)));
            setError("");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to load projects.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProjects();
    }, []);

    const resetForm = () => {
        setForm({ name: "", description: "" });
        setEditingId(null);
        setShowForm(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            if (editingId) {
                await api.put(`/projects/${editingId}`, form);
            } else {
                await api.post("/projects", form);
            }

            resetForm();
            await loadProjects();
        } catch (err) {
            setError(err.response?.data?.message || "Unable to save project.");
        }
    };

    const handleEdit = (project) => {
        setForm({
            name: project.name || "",
            description: project.description || ""
        });
        setEditingId(project._id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this project? Its tasks may also be deleted.")) return;

        try {
            await api.delete(`/projects/${id}`);
            await loadProjects();
        } catch (err) {
            setError(err.response?.data?.message || "Unable to delete project.");
        }
    };

    const filteredProjects = projects.filter((project) =>
        `${project.name} ${project.description || ""}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="management-page">
            <header className="management-header">
                <div>
                    <Link to="/dashboard" className="back-link">
                        <ArrowLeft size={16} /> Dashboard
                    </Link>
                    <h1>My Projects</h1>
                    <p>Organize your work into projects.</p>
                </div>

                <button className="primary-button" onClick={() => {
                    resetForm();
                    setShowForm(true);
                }}>
                    <Plus size={18} /> New Project
                </button>
            </header>

            {error && <div className="management-error">{error}</div>}

            {showForm && (
                <div className="form-panel">
                    <div className="form-panel-heading">
                        <h2>{editingId ? "Edit Project" : "Create Project"}</h2>
                        <button className="icon-button" onClick={resetForm}>
                            <X size={20} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="management-form">
                        <label>Project Name</label>
                        <input
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder="Enter project name"
                            minLength={2}
                            maxLength={100}
                            required
                        />

                        <label>Description</label>
                        <textarea
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                            placeholder="Describe your project"
                            maxLength={500}
                            rows={3}
                        />

                        <div className="form-actions">
                            <button type="button" className="secondary-button" onClick={resetForm}>
                                Cancel
                            </button>
                            <button type="submit" className="primary-button">
                                {editingId ? "Save Changes" : "Create Project"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="management-toolbar">
                <input
                    type="search"
                    placeholder="Search projects..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <span>{filteredProjects.length} projects</span>
            </div>

            {loading ? (
                <p className="management-empty">Loading projects...</p>
            ) : filteredProjects.length === 0 ? (
                <div className="management-empty">
                    <FolderKanban size={40} />
                    <h3>No projects found</h3>
                    <p>Create a project to get started.</p>
                </div>
            ) : (
                <div className="project-grid">
                    {filteredProjects.map((project) => (
                        <article className="project-card" key={project._id}>
                            <div className="project-card-top">
                                <div className="project-symbol">
                                    <FolderKanban size={22} />
                                </div>
                                <div className="project-actions">
                                    <button title="Edit" onClick={() => handleEdit(project)}>
                                        <Pencil size={17} />
                                    </button>
                                    <button title="Delete" onClick={() => handleDelete(project._id)}>
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </div>

                            <h3>{project.name}</h3>
                            <p>{project.description || "No description provided."}</p>

                            <div className="project-card-footer">
                                <span>Project</span>
                                <span>
                                    {project.createdAt
                                        ? new Date(project.createdAt).toLocaleDateString()
                                        : ""}
                                </span>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Projects;
