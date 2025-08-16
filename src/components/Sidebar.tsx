import { useAuth } from "../hooks/useAuth";

export default function Sidebar({ open }: { open: boolean; setOpen: (b: boolean) => void }) {
    const { user, logout, isAuthenticated } = useAuth();

    return (
        <aside
            className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"
                } md:relative`}
        >
            <nav className="p-4 h-full flex flex-col">
                {/* Header del sidebar */}
                <div className="mb-6">
                    <div className="flex items-center space-x-2 mb-4">
                        <img
                            src="/finguardian_logo.png"
                            alt="FinGuardian Logo"
                            className="w-8 h-8"
                        />
                        <h2 className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            FinGuardian
                        </h2>
                    </div>

                    {/* Información del usuario */}
                    {isAuthenticated && user && (
                        <div className="bg-gray-50 rounded-lg p-3 mb-4">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                                    <span className="text-indigo-600 font-medium text-sm">
                                        {user.username.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 truncate">
                                        {user.username}
                                    </p>
                                    <p className="text-xs text-gray-500 truncate">
                                        {user.email}
                                    </p>
                                    <p className="text-xs text-green-600 mt-1">
                                        Sesión activa
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Enlaces de navegación */}
                <div className="flex-1">
                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                        Navegación
                    </h3>
                    <ul className="space-y-2">
                        <li>
                            <a
                                href={user ? `/${user.username}` : "/"}
                                className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                            >
                                <span className="text-lg">📊</span>
                                <span className="text-sm font-medium">Dashboard</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                            >
                                <span className="text-lg">💰</span>
                                <span className="text-sm font-medium">Transacciones</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                            >
                                <span className="text-lg">🎯</span>
                                <span className="text-sm font-medium">Metas de Ahorro</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                            >
                                <span className="text-lg">📈</span>
                                <span className="text-sm font-medium">Presupuestos</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                            >
                                <span className="text-lg">📄</span>
                                <span className="text-sm font-medium">Reportes</span>
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Botón de logout */}
                {isAuthenticated && (
                    <div className="border-t border-gray-200 pt-4">
                        <button
                            onClick={logout}
                            className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                        >
                            <span className="text-lg">🚪</span>
                            <span className="text-sm font-medium">Cerrar Sesión</span>
                        </button>
                    </div>
                )}
            </nav>
        </aside>
    );
}
