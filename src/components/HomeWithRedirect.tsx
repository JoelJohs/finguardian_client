import { useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import Home from "../pages/Home";

export default function HomeWithRedirect() {
    const { isAuthenticated, user } = useAuth();

    // Si está autenticado, redirigir a su área personal
    useEffect(() => {
        if (isAuthenticated && user) {
            window.location.href = `/${user.username}`;
        }
    }, [isAuthenticated, user]);

    // Si no está autenticado o aún se está verificando, mostrar la página Home
    return <Home />;
}
