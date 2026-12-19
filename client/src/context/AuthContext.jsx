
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

    // Check whether a user is already logged in
    const fetchUser = async () => {
        try {
            const response = await api.get("/auth/me");

            setUser(response.data.data);
        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUser();
    }, []);

    // Register a new user
    const register = async (userData) => {
        const response = await api.post(
            "/auth/register",
            userData
        );

        await fetchUser();

        return response.data;
    };

    // Login existing user
    const login = async (credentials) => {
        const response = await api.post(
            "/auth/login",
            credentials
        );

        await fetchUser();

        return response.data;
    };

    // Logout user
    const logout = async () => {
        try {
            await api.post("/auth/logout");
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

// Custom hook to access authentication
export const useAuth = () => {
    return useContext(AuthContext);
};
