import { useState, useEffect, useCallback, useRef } from "react";
import toast from "react-hot-toast";
import api from "../api/client";

export function useAuth() {
    const [loading, setLoading] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
    const [user, setUser] = useState<{ id: string; username: string; email: string } | null>(null);
    const [error, setError] = useState<string | null>(null);
    const hasCheckedAuthRef = useRef(false);

    const checkAuthStatus = useCallback(async () => {
        if (hasCheckedAuthRef.current) return; // Evitar múltiples llamadas
        hasCheckedAuthRef.current = true;

        try {
            const response = await api.get('/api/users/me');
            setIsAuthenticated(true);
            const userData = response.data as { user: { id: string; username: string; email: string } };
            setUser(userData.user);
        } catch {
            setIsAuthenticated(false);
            setUser(null);
        }
    }, []);

    // Verificar estado de autenticación al cargar (solo una vez)
    useEffect(() => {
        checkAuthStatus();
    }, [checkAuthStatus]);

    const login = async (username: string, password: string, rememberMe: boolean = false) => {
        setLoading(true);
        setError(null);
        try {
            const response = await api.post("/api/users/login", {
                username,
                password,
                rememberMe
            });
            console.log("Login response:", response);
            console.log("Response data:", response.data);

            if (response.status === 200) {
                const data = response.data as {
                    user: { id: string; username: string; email: string }
                };

                // El backend establece la cookie automáticamente
                setIsAuthenticated(true);
                setUser(data.user);
                hasCheckedAuthRef.current = true; // Evitar recheck inmediato

                toast.success(`¡Bienvenido de vuelta, ${data.user.username}!`);

                // Redirigir al área personal del usuario
                window.location.href = `/${username}`;
            }

        } catch (error: unknown) {
            console.error("Login error:", error);
            setIsAuthenticated(false);
            setUser(null);

            // Extraer mensaje de error más específico
            let errorMessage = "Error al iniciar sesión";

            if (error && typeof error === 'object' && 'response' in error) {
                const axiosError = error as { response?: { status?: number; data?: { message?: string } } };
                if (axiosError.response?.status === 401) {
                    errorMessage = "Usuario o contraseña incorrectos";
                } else if (axiosError.response?.status === 429) {
                    errorMessage = "Demasiadas peticiones. Por favor, espera un momento antes de intentar de nuevo.";
                } else if (axiosError.response?.data?.message) {
                    errorMessage = axiosError.response.data.message;
                } else {
                    errorMessage = "Error al iniciar sesión";
                }
            } else {
                errorMessage = "Error de conexión";
            }

            setError(errorMessage);
            toast.error(errorMessage);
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

        // Limpiar estado
        setIsAuthenticated(false);
        setUser(null);
        hasCheckedAuthRef.current = false; // Permitir recheck en próximo login

        toast.success("Sesión cerrada exitosamente");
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