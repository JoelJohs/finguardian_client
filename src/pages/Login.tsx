import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const { login, loading, isAuthenticated, user, error } = useAuth();

    // Si ya está autenticado, redirigir a su área personal
    useEffect(() => {
        if (isAuthenticated && user) {
            window.location.href = `/${user.username}`;
        }
    }, [isAuthenticated, user]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Attempting login with:", { username, password: "***", rememberMe });
        login(username, password, rememberMe);
    };

    // Si está autenticado, redirigir
    if (isAuthenticated && user) {
        return <Navigate to={`/${user.username}`} replace />;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
            {/* Background decorations */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-32 w-80 h-80 bg-gradient-to-r from-indigo-300 to-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
                <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-gradient-to-r from-purple-300 to-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-pink-300 to-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
            </div>

            <div className="relative bg-white/80 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl w-full max-w-md border border-white/20">
                {/* Logo y volver */}
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center space-x-2 mb-6">
                        <img
                            src="/finguardian_logo.png"
                            alt="FinGuardian Logo"
                            className="w-12 h-12"
                        />
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            FinGuardian
                        </h1>
                    </div>

                    <a
                        href="/"
                        className="inline-flex items-center text-indigo-600 hover:text-indigo-800 text-sm font-medium transition-colors group"
                    >
                        <span className="group-hover:-translate-x-1 transition-transform duration-300">←</span>
                        <span className="ml-1">Volver al inicio</span>
                    </a>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">
                            ¡Bienvenido de vuelta!
                        </h2>
                        <p className="text-gray-600">
                            Inicia sesión para continuar con tu gestión financiera
                        </p>
                    </div>

                    <div className="space-y-5">
                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                                Usuario
                            </label>
                            <div className="relative">
                                <input
                                    id="username"
                                    type="text"
                                    placeholder="Ingresa tu usuario"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm"
                                    required
                                />
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                    <span className="text-gray-400 text-lg">👤</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                Contraseña
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    type="password"
                                    placeholder="Ingresa tu contraseña"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm"
                                    required
                                />
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                    <span className="text-gray-400 text-lg">🔒</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <label className="flex items-center group cursor-pointer">
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded transition-colors"
                            />
                            <div className="ml-2">
                                <span className="text-sm text-gray-600 group-hover:text-gray-800 transition-colors">
                                    Recordarme
                                </span>
                                <p className="text-xs text-gray-400">
                                    {rememberMe ? "Sesión activa por 7 días" : "Sesión activa por 24 horas"}
                                </p>
                            </div>
                        </label>
                        <a href="#" className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">
                            ¿Olvidaste tu contraseña?
                        </a>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3.5 rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 relative overflow-hidden group"
                    >
                        <span className="relative z-10">
                            {loading ? (
                                <div className="flex items-center justify-center">
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                    Entrando...
                                </div>
                            ) : (
                                "Iniciar Sesión"
                            )}
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                    </button>

                    {error && (
                        <div className="mt-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center space-x-2 animate-fade-in">
                            <span className="text-lg">⚠️</span>
                            <span>{error}</span>
                        </div>
                    )}
                </form>

                {/* Enlace para registro */}
                <div className="text-center mt-8 pt-6 border-t border-gray-200">
                    <p className="text-gray-600 text-sm">
                        ¿No tienes cuenta?{" "}
                        <a href="/register" className="text-indigo-600 hover:text-indigo-800 font-medium hover:underline transition-colors">
                            Regístrate gratis
                        </a>
                    </p>
                </div>

                {/* Trust indicators */}
                <div className="mt-8 text-center">
                    <div className="flex items-center justify-center space-x-4 text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                            <span>🔒</span>
                            <span>Seguro</span>
                        </div>
                        <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                        <div className="flex items-center space-x-1">
                            <span>⚡</span>
                            <span>Rápido</span>
                        </div>
                        <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                        <div className="flex items-center space-x-1">
                            <span>✨</span>
                            <span>Confiable</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login