import { useAuth } from "../hooks/useAuth";

export default function Sidebar({ open }: { open: boolean; setOpen: (b: boolean) => void }) {
    const { user, logout, isAuthenticated } = useAuth();

    return (
        <aside
            className={`fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50 backdrop-blur-xl border-r border-white/20 shadow-2xl transform transition-all duration-300 md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"
                } md:relative`}
        >
            <nav className="p-6 h-full flex flex-col">
                {/* Header del sidebar */}
                <div className="mb-8">
                    <div className="flex items-center space-x-3 mb-6">
                        <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold text-lg">F</span>
                        </div>
                        <h2 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            FinGuardian
                        </h2>
                    </div>

                    {/* Información del usuario */}
                    {isAuthenticated && user && (
                        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 mb-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                                    <span className="text-white font-bold text-lg">
                                        {user.username.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-gray-900 truncate">
                                        {user.username}
                                    </p>
                                    <p className="text-xs text-gray-600 truncate">
                                        {user.email}
                                    </p>
                                    <div className="flex items-center mt-1">
                                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                                        <p className="text-xs font-medium text-green-600">
                                            Sesión activa
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Enlaces de navegación */}
                <div className="flex-1">
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 px-2">
                        Navegación
                    </h3>
                    <ul className="space-y-3">
                        <li>
                            <a
                                href={user ? `/${user.username}` : "/"}
                                className="group flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 hover:text-indigo-600 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 border border-transparent hover:border-indigo-100"
                            >
                                <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-300">
                                    <span className="text-sm">📊</span>
                                </div>
                                <span className="text-sm font-semibold group-hover:font-bold transition-all duration-300">Dashboard</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href={user ? `/${user.username}/transactions` : "#"}
                                className="group flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 hover:text-indigo-600 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 border border-transparent hover:border-indigo-100"
                            >
                                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center text-white shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-300">
                                    <span className="text-sm">💰</span>
                                </div>
                                <span className="text-sm font-semibold group-hover:font-bold transition-all duration-300">Transacciones</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href={user ? `/${user.username}/savings` : "#"}
                                className="group flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 hover:text-indigo-600 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 border border-transparent hover:border-indigo-100"
                            >
                                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center text-white shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-300">
                                    <span className="text-sm">🎯</span>
                                </div>
                                <span className="text-sm font-semibold group-hover:font-bold transition-all duration-300">Metas de Ahorro</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href={user ? `/${user.username}/budgets` : "#"}
                                className="group flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 hover:text-indigo-600 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 border border-transparent hover:border-indigo-100"
                            >
                                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center text-white shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-300">
                                    <span className="text-sm">📈</span>
                                </div>
                                <span className="text-sm font-semibold group-hover:font-bold transition-all duration-300">Presupuestos</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href={user ? `/${user.username}/analysis` : "#"}
                                className="group flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 hover:text-indigo-600 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 border border-transparent hover:border-indigo-100"
                            >
                                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center text-white shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-300">
                                    <span className="text-sm">🤖</span>
                                </div>
                                <span className="text-sm font-semibold group-hover:font-bold transition-all duration-300">Análisis IA</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href={user ? `/${user.username}/reports` : "#"}
                                className="group flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 hover:text-indigo-600 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 border border-transparent hover:border-indigo-100"
                            >
                                <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg flex items-center justify-center text-white shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-300">
                                    <span className="text-sm">📄</span>
                                </div>
                                <span className="text-sm font-semibold group-hover:font-bold transition-all duration-300">Reportes</span>
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Botón de logout */}
                {isAuthenticated && (
                    <div className="border-t border-white/20 pt-6">
                        <button
                            onClick={logout}
                            className="w-full group flex items-center space-x-3 px-4 py-3 rounded-xl text-red-600 hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 hover:text-red-700 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 border border-transparent hover:border-red-100"
                        >
                            <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-pink-600 rounded-lg flex items-center justify-center text-white shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-300">
                                <span className="text-sm">🚪</span>
                            </div>
                            <span className="text-sm font-semibold group-hover:font-bold transition-all duration-300">Cerrar Sesión</span>
                        </button>
                    </div>
                )}
            </nav>
        </aside>
    );
}
