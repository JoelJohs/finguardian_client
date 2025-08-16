export default function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            {/* Header/Navigation */}
            <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-white/20 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <div className="flex items-center space-x-2">
                                <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-lg">F</span>
                                </div>
                                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                    FinGuardian
                                </h1>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <a
                                href="/register"
                                className="text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
                            >
                                Registrarse
                            </a>
                            <a
                                href="/login"
                                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                            >
                                Iniciar Sesión
                            </a>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
                <div className="text-center">
                    <div className="mb-8">
                        <div className="inline-flex items-center px-4 py-2 bg-indigo-100 rounded-full mb-6">
                            <span className="text-indigo-600 text-sm font-medium">🚀 Nuevo: Dashboard con IA integrada</span>
                        </div>
                    </div>

                    <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                        Controla tus
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> finanzas </span>
                        como un
                        <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"> profesional</span>
                    </h2>

                    <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
                        La plataforma más intuitiva para gestionar tus ingresos, gastos e inversiones.
                        <br className="hidden sm:block" />
                        Toma el control de tu futuro financiero con herramientas poderosas y fáciles de usar.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                        <a
                            href="/register"
                            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 group"
                        >
                            Comenzar Ahora
                            <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
                        </a>
                        <button className="border-2 border-indigo-600 text-indigo-600 px-8 py-4 rounded-full text-lg font-medium hover:bg-indigo-50 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1">
                            <span className="mr-2">📹</span>
                            Ver Demo
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-indigo-600 mb-2">10K+</div>
                            <div className="text-gray-600">Usuarios activos</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-purple-600 mb-2">$50M+</div>
                            <div className="text-gray-600">Dinero gestionado</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-pink-600 mb-2">99.9%</div>
                            <div className="text-gray-600">Tiempo de actividad</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-green-600 mb-2">4.9★</div>
                            <div className="text-gray-600">Valoración promedio</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="bg-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h3 className="text-4xl font-bold text-gray-900 mb-6">
                            ¿Por qué elegir FinGuardian?
                        </h3>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Herramientas diseñadas para simplificar tu vida financiera y ayudarte a alcanzar tus metas
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-10">
                        <div className="group text-center p-8 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                                <span className="text-3xl">📊</span>
                            </div>
                            <h4 className="text-2xl font-bold text-gray-900 mb-4">
                                Análisis Inteligente
                            </h4>
                            <p className="text-gray-600 leading-relaxed">
                                Obtén insights automáticos sobre tus patrones de gasto y ahorro con IA avanzada
                            </p>
                            <div className="mt-6">
                                <span className="text-indigo-600 font-medium hover:text-indigo-700 cursor-pointer">
                                    Descubrir más →
                                </span>
                            </div>
                        </div>

                        <div className="group text-center p-8 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                            <div className="bg-gradient-to-r from-purple-500 to-pink-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                                <span className="text-3xl">🛡️</span>
                            </div>
                            <h4 className="text-2xl font-bold text-gray-900 mb-4">
                                Seguridad Total
                            </h4>
                            <p className="text-gray-600 leading-relaxed">
                                Tus datos financieros protegidos con cifrado de nivel bancario y autenticación de dos factores
                            </p>
                            <div className="mt-6">
                                <span className="text-purple-600 font-medium hover:text-purple-700 cursor-pointer">
                                    Ver seguridad →
                                </span>
                            </div>
                        </div>

                        <div className="group text-center p-8 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                            <div className="bg-gradient-to-r from-pink-500 to-red-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                                <span className="text-3xl">📱</span>
                            </div>
                            <h4 className="text-2xl font-bold text-gray-900 mb-4">
                                Acceso Multiplataforma
                            </h4>
                            <p className="text-gray-600 leading-relaxed">
                                Gestiona tus finanzas desde cualquier dispositivo con sincronización en tiempo real
                            </p>
                            <div className="mt-6">
                                <span className="text-pink-600 font-medium hover:text-pink-700 cursor-pointer">
                                    Probar ahora →
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Additional Features Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
                        <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                            <div className="text-2xl mb-3">💡</div>
                            <h5 className="font-semibold text-gray-900 mb-2">Consejos IA</h5>
                            <p className="text-sm text-gray-600">Recomendaciones personalizadas</p>
                        </div>
                        <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
                            <div className="text-2xl mb-3">📈</div>
                            <h5 className="font-semibold text-gray-900 mb-2">Reportes Avanzados</h5>
                            <p className="text-sm text-gray-600">Visualizaciones interactivas</p>
                        </div>
                        <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl">
                            <div className="text-2xl mb-3">🎯</div>
                            <h5 className="font-semibold text-gray-900 mb-2">Metas Inteligentes</h5>
                            <p className="text-sm text-gray-600">Seguimiento automático</p>
                        </div>
                        <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl">
                            <div className="text-2xl mb-3">🔔</div>
                            <h5 className="font-semibold text-gray-900 mb-2">Alertas Smart</h5>
                            <p className="text-sm text-gray-600">Notificaciones inteligentes</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-gradient-to-r from-gray-900 to-black text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-4 gap-8 mb-12">
                        <div className="col-span-2 md:col-span-1">
                            <div className="flex items-center space-x-2 mb-4">
                                <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-lg">F</span>
                                </div>
                                <h4 className="text-2xl font-bold">FinGuardian</h4>
                            </div>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                Tu guardián financiero personal. Construyendo futuros financieros más brillantes.
                            </p>
                            <div className="flex space-x-4">
                                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors">
                                    <span className="text-sm">📧</span>
                                </a>
                                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors">
                                    <span className="text-sm">🐦</span>
                                </a>
                                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors">
                                    <span className="text-sm">💼</span>
                                </a>
                            </div>
                        </div>

                        <div>
                            <h5 className="text-lg font-semibold mb-4">Producto</h5>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#" className="hover:text-white transition-colors">Características</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Precios</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Seguridad</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                            </ul>
                        </div>

                        <div>
                            <h5 className="text-lg font-semibold mb-4">Recursos</h5>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Guías</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Centro de Ayuda</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Webinars</a></li>
                            </ul>
                        </div>

                        <div>
                            <h5 className="text-lg font-semibold mb-4">Empresa</h5>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#" className="hover:text-white transition-colors">Sobre nosotros</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Carreras</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Contacto</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Prensa</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 pt-8">
                        <div className="flex flex-col md:flex-row justify-between items-center">
                            <p className="text-gray-500 mb-4 md:mb-0">
                                © 2025 FinGuardian. Todos los derechos reservados.
                            </p>
                            <div className="flex space-x-6 text-gray-500 text-sm">
                                <a href="#" className="hover:text-white transition-colors">Privacidad</a>
                                <a href="#" className="hover:text-white transition-colors">Términos</a>
                                <a href="#" className="hover:text-white transition-colors">Cookies</a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
