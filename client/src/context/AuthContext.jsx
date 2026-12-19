
import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import api from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Get currently logged-in user
    const fetchUser = async () => {
        try {
            const response = await api.get("/auth/me");

            // Backend returns { success: true, user: {...} }
            const currentUser = response.data.user;

            setUser(currentUser);
            return currentUser;

        } catch (error) {
            console.error("Fetch user error:", error);
            setUser(null);
            return null;

        } finally {
            setLoading(false);
        }
    };

    // Check authentication when application loads
    useEffect(() => {
        fetchUser();
    }, []);

    // Register
    const register = async (userData) => {
        await api.post("/auth/register", userData);
        return await fetchUser();
    };

    // Login
    const login = async (credentials) => {
        await api.post("/auth/login", credentials);
        return await fetchUser();
    };

    // Logout
    const logout = async () => {
        try {
            await api.post("/auth/logout");
        } catch (error) {
            console.error("Logout error:", error);
        } finally {
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                register,
                login,
                logout,
                fetchUser
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
