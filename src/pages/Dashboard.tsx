
import { useState } from "react";
import { useSummary } from "../hooks/useSumary"; // Mantener el nombre existente (con el typo)
import { useAuth } from "../hooks/useAuth";
import { useCategoryStats } from "../hooks/useCategoryStats";
import { Loader } from "../components/Loader";
import TransactionModal from "../components/TransactionModal";
import FAB from "../components/FAB";
import GeneralFinancialTipsCard from "../components/GeneralFinancialTipsCard";

const Dashboard = () => {
    const { user } = useAuth();
    const { data: summaryData, isLoading, error } = useSummary();
    const { data: categoryStats, isLoading: categoryStatsLoading } = useCategoryStats(user?.id);
    const [modalOpen, setModalOpen] = useState(false);

    // Función para obtener colores de Tailwind basados en el color hex de la categoría
    const getTailwindColors = (hexColor: string) => {
        const colorMap: { [key: string]: { bg: string, text: string, progressBg: string, progressFill: string } } = {
            '#ef4444': { bg: 'from-red-50 to-red-100/50', text: 'text-red-600', progressBg: 'bg-red-200', progressFill: 'from-red-500 to-red-600' },
            '#f59e0b': { bg: 'from-amber-50 to-amber-100/50', text: 'text-amber-600', progressBg: 'bg-amber-200', progressFill: 'from-amber-500 to-amber-600' },
            '#10b981': { bg: 'from-emerald-50 to-emerald-100/50', text: 'text-emerald-600', progressBg: 'bg-emerald-200', progressFill: 'from-emerald-500 to-emerald-600' },
            '#3b82f6': { bg: 'from-blue-50 to-blue-100/50', text: 'text-blue-600', progressBg: 'bg-blue-200', progressFill: 'from-blue-500 to-blue-600' },
            '#8b5cf6': { bg: 'from-violet-50 to-violet-100/50', text: 'text-violet-600', progressBg: 'bg-violet-200', progressFill: 'from-violet-500 to-violet-600' },
            '#a855f7': { bg: 'from-purple-50 to-purple-100/50', text: 'text-purple-600', progressBg: 'bg-purple-200', progressFill: 'from-purple-500 to-purple-600' },
            '#ec4899': { bg: 'from-pink-50 to-pink-100/50', text: 'text-pink-600', progressBg: 'bg-pink-200', progressFill: 'from-pink-500 to-pink-600' },
            '#06b6d4': { bg: 'from-cyan-50 to-cyan-100/50', text: 'text-cyan-600', progressBg: 'bg-cyan-200', progressFill: 'from-cyan-500 to-cyan-600' },
            '#84cc16': { bg: 'from-lime-50 to-lime-100/50', text: 'text-lime-600', progressBg: 'bg-lime-200', progressFill: 'from-lime-500 to-lime-600' },
            '#f97316': { bg: 'from-orange-50 to-orange-100/50', text: 'text-orange-600', progressBg: 'bg-orange-200', progressFill: 'from-orange-500 to-orange-600' },
            '#64748b': { bg: 'from-slate-50 to-slate-100/50', text: 'text-slate-600', progressBg: 'bg-slate-200', progressFill: 'from-slate-500 to-slate-600' },
        };

        return colorMap[hexColor] || colorMap['#64748b']; // Default a slate si no se encuentra el color
    };

    // Separar estadísticas por tipo
    const expenseStats = categoryStats?.filter(stat => stat.categoryType === 'expense') || [];
    const incomeStats = categoryStats?.filter(stat => stat.categoryType === 'income') || [];

    // Calcular el total de gastos para los porcentajes
    const totalExpenses = expenseStats.reduce((sum, stat) => sum + Number(stat.totalAmount), 0);

    if (isLoading) {
        return <Loader />;
    }

    if (error) {
        return (
            <div className="p-6">
                <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
                    Error al cargar los datos del dashboard. Por favor, intenta de nuevo.
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
            {/* Header Section */}
            <div className="mb-12">
                <div className="bg-white/70 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/20">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                                Dashboard Financiero
                            </h1>
                            <p className="text-gray-600 text-lg">
                                Resumen de tu actividad financiera del mes
                            </p>
                        </div>
                        <div className="hidden md:block">
                            <div className="w-20 h-20 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                                <span className="text-3xl">📊</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Grid de cards de resumen */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                <div className="group bg-white/70 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <span className="text-2xl">💰</span>
                        </div>
                        <div className="text-right">
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Balance Disponible</h3>
                        </div>
                    </div>
                    <p className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                        ${summaryData?.summary?.balance?.toFixed(2) || '0.00'}
                    </p>
                    <div className="mt-2 text-sm text-green-600 font-medium">
                        {summaryData?.summary?.balance && summaryData.summary.balance >= 0
                            ? '↗ Saldo positivo'
                            : '⚠ Saldo negativo'
                        }
                    </div>
                </div>

                <div className="group bg-white/70 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <span className="text-2xl">📈</span>
                        </div>
                        <div className="text-right">
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Ingresos del Mes</h3>
                        </div>
                    </div>
                    <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                        ${summaryData?.summary?.income?.toFixed(2) || '0.00'}
                    </p>
                    <div className="mt-2 text-sm text-blue-600 font-medium">
                        {summaryData?.summary?.income && summaryData.summary.income > 0
                            ? '💼 Dinero recibido'
                            : '📋 Sin ingresos registrados'
                        }
                    </div>
                </div>

                <div className="group bg-white/70 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <span className="text-2xl">📉</span>
                        </div>
                        <div className="text-right">
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Gastos del Mes</h3>
                        </div>
                    </div>
                    <p className="text-3xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
                        ${summaryData?.summary?.expense?.toFixed(2) || '0.00'}
                    </p>
                    <div className="mt-2 text-sm text-red-600 font-medium">
                        {summaryData?.summary?.expense && summaryData.summary.expense > 0
                            ? '💳 Dinero gastado'
                            : '🎉 Sin gastos registrados'
                        }
                    </div>
                </div>

                <div className="group bg-white/70 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <span className="text-2xl">📊</span>
                        </div>
                        <div className="text-right">
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Tasa de Ahorro</h3>
                        </div>
                    </div>
                    <p className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                        {summaryData?.summary?.income && summaryData.summary.income > 0
                            ? `${((summaryData.summary.balance / summaryData.summary.income) * 100).toFixed(1)}%`
                            : '0.0%'
                        }
                    </p>
                    <div className="mt-2 text-sm text-purple-600 font-medium">
                        {summaryData?.summary?.income && summaryData.summary.income > 0 && (summaryData.summary.balance / summaryData.summary.income) * 100 >= 20
                            ? '🎉 ¡Excelente ahorro!'
                            : summaryData?.summary?.income && summaryData.summary.income > 0 && (summaryData.summary.balance / summaryData.summary.income) * 100 >= 10
                                ? '👍 Buen progreso'
                                : '💪 Sigue mejorando'
                        }
                    </div>
                </div>
            </div>

            {/* Sección de Transacciones por Categoría */}
            <div className="mb-12">
                <div className="bg-white/70 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                                <span className="text-lg">📊</span>
                            </div>
                            <div>
                                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                                    Transacciones por Categoría
                                </h2>
                                <p className="text-sm text-gray-500">
                                    {new Date().toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
                                </p>
                            </div>
                        </div>
                    </div>

                    {categoryStatsLoading ? (
                        <div className="flex items-center justify-center py-8">
                            <Loader />
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {/* Sección de Ingresos */}
                            {incomeStats.length > 0 && (
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
                                        <span className="mr-2">💰</span>
                                        Ingresos
                                    </h3>
                                    <div className="space-y-3">
                                        {incomeStats.slice(0, 3).map((stat) => {
                                            const colors = getTailwindColors(stat.categoryColor);
                                            return (
                                                <div key={stat.categoryId} className={`group p-4 bg-gradient-to-r ${colors.bg} rounded-2xl hover:shadow-lg transition-all duration-300`}>
                                                    <div className="flex justify-between items-center">
                                                        <div className="flex items-center space-x-2">
                                                            <span className={`${colors.text} text-lg`}>{stat.categoryIcon}</span>
                                                            <span className="font-semibold text-gray-900">{stat.categoryName}</span>
                                                        </div>
                                                        <span className={`text-lg font-bold ${colors.text}`}>+${Number(stat.totalAmount).toFixed(2)}</span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Sección de Gastos */}
                            {expenseStats.length > 0 && (
                                <div>
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="text-lg font-semibold text-gray-700 flex items-center">
                                            <span className="mr-2">💸</span>
                                            Gastos
                                        </h3>
                                        <div className="text-right">
                                            <p className="text-sm text-gray-500">Total</p>
                                            <p className="text-lg font-bold text-red-600">${totalExpenses.toFixed(2)}</p>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        {expenseStats.slice(0, 5).map((stat) => {
                                            const colors = getTailwindColors(stat.categoryColor);
                                            const statAmount = Number(stat.totalAmount);
                                            const percentage = totalExpenses > 0 ? (statAmount / totalExpenses) * 100 : 0;
                                            return (
                                                <div key={stat.categoryId} className={`group p-4 bg-gradient-to-r ${colors.bg} rounded-2xl hover:shadow-lg transition-all duration-300`}>
                                                    <div className="flex justify-between items-center mb-3">
                                                        <div className="flex items-center space-x-2">
                                                            <span className={`${colors.text} text-lg`}>{stat.categoryIcon}</span>
                                                            <span className="font-semibold text-gray-900">{stat.categoryName}</span>
                                                        </div>
                                                        <span className={`text-lg font-bold ${colors.text}`}>${Number(stat.totalAmount).toFixed(2)}</span>
                                                    </div>
                                                    <div className={`w-full ${colors.progressBg} rounded-full h-3 shadow-inner`}>
                                                        <div
                                                            className={`bg-gradient-to-r ${colors.progressFill} h-3 rounded-full shadow-lg transition-all duration-500 hover:shadow-xl`}
                                                            style={{ width: `${Math.min(percentage, 100)}%` }}
                                                        ></div>
                                                    </div>
                                                    <div className={`mt-2 text-sm ${colors.text} font-medium`}>
                                                        {percentage.toFixed(1)}% del total de gastos
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Mensaje si no hay datos */}
                            {expenseStats.length === 0 && incomeStats.length === 0 && (
                                <div className="text-center py-8">
                                    <span className="text-6xl mb-4 block">📊</span>
                                    <p className="text-gray-500 text-lg">No hay transacciones este mes</p>
                                    <p className="text-gray-400 text-sm mt-2">¡Agrega tu primera transacción!</p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Consejo Financiero con IA */}
                    <div className="mt-8">
                        <GeneralFinancialTipsCard />
                    </div>

                    {/* Botones de acción */}
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <a
                            href={user ? `/${user.username}/analysis` : "#"}
                            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-2xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center space-x-2"
                        >
                            <span>📈</span>
                            <span>Ver Análisis Detallado</span>
                        </a>
                        <a
                            href={user ? `/${user.username}/transactions` : "#"}
                            className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-2xl font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-center flex items-center justify-center space-x-2"
                        >
                            <span>💳</span>
                            <span>Ver Todas las Transacciones</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* FAB para agregar nueva transacción */}
            <FAB onClick={() => setModalOpen(true)} />

            {/* Modal para agregar/editar transacciones */}
            <TransactionModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
            />
        </div>
    );
}

export default Dashboard