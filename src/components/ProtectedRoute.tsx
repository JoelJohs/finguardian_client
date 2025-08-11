import { Navigate, useParams } from "react-router";
import { useEffect } from "react";
import { useAuth } from "../hooks/useAuth";

interface Props {
    children: React.ReactNode;
}

export default function ProtectedRoute({ children }: Props) {
    const { isAuthenticated, user, checkAuthStatus } = useAuth();
    const { username } = useParams();

    useEffect(() => {
        checkAuthStatus();
    }, [checkAuthStatus]);

    // Mostrar loading mientras se verifica la autenticación
    if (isAuthenticated === null) {
        return <div className="flex items-center justify-center min-h-screen">
            <div className="text-lg">Verificando autenticación...</div>
        </div>;
    }

    // Si no está autenticado, redirigir a Home
    if (!isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    // Si está autenticado pero accediendo al área de otro usuario, redirigir a su propia área
    if (user && username && user.username !== username) {
        return <Navigate to={`/${user.username}`} replace />;
    }

    return <>{children}</>;
}