
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
    const { user, logout } = useAuth();

    const handleLogout = async () => {
        await logout();
    };

    return (
        <div className="dashboard-container">
            <h1>Welcome to TaskFlow!</h1>

            <p>
                Hello, {user?.name || "User"}.
                Your account is successfully connected.
            </p>

            <button onClick={handleLogout}>
                Logout
            </button>
        </div>
    );
};

export default Dashboard;
