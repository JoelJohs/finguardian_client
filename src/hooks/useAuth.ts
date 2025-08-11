import { useState, useEffect } from "react";
import api from "../api/client";
import Cookies from "js-cookie";

export function useAuth() {
    const [loading, setLoading] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
    const [user, setUser] = useState<{ username: string } | null>(null);
    const [error, setError] = useState<string | null>(null);

    // Verificar estado de autenticación al cargar
    useEffect(() => {
        checkAuthStatus();
    }, []);

    const checkAuthStatus = async () => {
        const token = Cookies.get("token");

        if (!token) {
            setIsAuthenticated(false);
            setUser(null);
            return;
        }

        try {
            const response = await api.get('/api/users/me');
            setIsAuthenticated(true);
            setUser(response.data as { username: string }); // Asumir que el backend devuelve { username: "..." }
        } catch (error: unknown) {
            if (error && typeof error === 'object' && 'response' in error &&
                error.response && typeof error.response === 'object' && 'status' in error.response &&
                error.response.status === 401) {
                Cookies.remove("token");
            }
            setIsAuthenticated(false);
            setUser(null);
        }
    };

    const login = async (username: string, password: string) => {
        setLoading(true);
        setError(null);
        try {
            const response = await api.post("/api/users/login", { username, password });
            console.log("Login response:", response);

            // Verificar si se estableció la cookie y obtener info del usuario
            setTimeout(async () => {
                const token = Cookies.get("token");
                if (token) {
                    setIsAuthenticated(true);
                    // Redirigir al área personal del usuario
                    window.location.href = `/${username}`;
                } else {
                    console.error("Token not found after login");
                    setError("Error de autenticación");
                }
            }, 100);

        } catch (error: unknown) {
            console.error("Login error:", error);
            setIsAuthenticated(false);
            setUser(null);

            // Extraer mensaje de error más específico
            if (error && typeof error === 'object' && 'response' in error) {
                const axiosError = error as { response?: { status?: number; data?: { message?: string } } };
                if (axiosError.response?.status === 401) {
                    setError("Usuario o contraseña incorrectos");
                } else if (axiosError.response?.data?.message) {
                    setError(axiosError.response.data.message);
                } else {
                    setError("Error al iniciar sesión");
                }
            } else {
                setError("Error de conexión");
            }
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        try {
            await api.post("/api/users/logout");
        } catch {
            // Ignorar errores de logout
        }

        Cookies.remove("token");
        setIsAuthenticated(false);
        setUser(null);
        window.location.href = "/";
    };

    return {
        login,
        logout,
        loading,
        isAuthenticated,
        user,
        error,
        checkAuthStatus
    };
}