import { useState } from 'react';
import { useSavingsGoals, useSavingsStats } from '../hooks/useSavingsGoals';
import { useDashboardSummary } from '../hooks/useDashboard';
import { Loader } from '../components/Loader';
import SavingsGoalCard from '../components/SavingsGoalCard';
import CreateSavingsGoalModal from '../components/CreateSavingsGoalModal';

export default function SavingsPage() {
    const { data: savingsGoals, isLoading, error } = useSavingsGoals();
    const { data: stats, isLoading: statsLoading } = useSavingsStats();
    const { data: dashboardData } = useDashboardSummary('month');
    const [showCreateForm, setShowCreateForm] = useState(false);

    if (isLoading || statsLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center">
                <Loader />
            </div>
        );
    }

    // Debug temporal para verificar datos
    if (stats && dashboardData) {
        console.log('📊 Comparación de datos:', {
            savingsStats: {
                totalBalance: stats.totalBalance,
                totalSaved: stats.totalSaved,
                availableToSpend: stats.availableToSpend,
            },
            dashboardData: {
                totalIncomeMonth: dashboardData.summary.income,
                totalExpenseMonth: dashboardData.summary.expense,
                balanceMonth: dashboardData.summary.balance,
            },
            difference: {
                // El balance total debería ser mucho mayor que el balance del mes
                balanceDiff: stats.totalBalance - dashboardData.summary.balance
            }
        });
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-4xl mb-4">⚠️</div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Error al cargar metas</h2>
                    <p className="text-gray-600">Ocurrió un error al cargar las metas de ahorro.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="bg-gradient-to-r from-green-600 via-blue-600 to-purple-700 text-white p-8 rounded-3xl shadow-xl mb-8">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                                🎯 Metas de Ahorro
                            </h1>
                            <p className="text-blue-100 text-lg">
                                Alcanza tus objetivos financieros paso a paso
                            </p>
                        </div>
                        <div className="mt-6 lg:mt-0">
                            <button
                                onClick={() => setShowCreateForm(true)}
                                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 flex items-center gap-2"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                                Nueva Meta
                            </button>
                        </div>
                    </div>
                </div>

                {/* Resumen estadísticas */}
                {stats && !statsLoading && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
                        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-green-600">
                                    {stats.totalGoals}
                                </div>
                                <div className="text-sm text-gray-600 mt-1">Total de Metas</div>
                            </div>
                        </div>

                        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-blue-600">
                                    {stats.completedGoals}
                                </div>
                                <div className="text-sm text-gray-600 mt-1">✅ Completadas</div>
                            </div>
                        </div>

                        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-purple-600">
                                    ${stats.totalSaved.toLocaleString()}
                                </div>
                                <div className="text-sm text-gray-600 mt-1">💰 Total Ahorrado</div>
                            </div>
                        </div>

                        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-orange-600">
                                    ${stats.totalTargetAmount.toLocaleString()}
                                </div>
                                <div className="text-sm text-gray-600 mt-1">🎯 Meta Total</div>
                            </div>
                        </div>

                        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-gray-700">
                                    ${stats.totalBalance.toLocaleString()}
                                </div>
                                <div className="text-sm text-gray-600 mt-1">💳 Balance Total</div>
                            </div>
                        </div>

                        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
                            <div className="text-center">
                                <div className={`text-2xl font-bold ${stats.availableToSpend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    ${stats.availableToSpend.toLocaleString()}
                                </div>
                                <div className="text-sm text-gray-600 mt-1">💸 Disponible</div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Debug card temporal */}
                {stats && dashboardData && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
                        <h3 className="text-lg font-bold text-yellow-800 mb-3">🔍 Debug - Comparación de Balances</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div className="bg-white p-3 rounded-lg">
                                <h4 className="font-semibold text-blue-700 mb-2">Savings API</h4>
                                <p><strong>Balance Total:</strong> ${stats.totalBalance.toLocaleString()}</p>
                                <p><strong>Total Ahorrado:</strong> ${stats.totalSaved.toLocaleString()}</p>
                                <p><strong>Disponible:</strong> ${stats.availableToSpend.toLocaleString()}</p>
                            </div>
                            <div className="bg-white p-3 rounded-lg">
                                <h4 className="font-semibold text-green-700 mb-2">Dashboard API (Este Mes)</h4>
                                <p><strong>Ingresos:</strong> ${dashboardData.summary.income.toLocaleString()}</p>
                                <p><strong>Gastos:</strong> ${dashboardData.summary.expense.toLocaleString()}</p>
                                <p><strong>Balance Mes:</strong> ${dashboardData.summary.balance.toLocaleString()}</p>
                            </div>
                        </div>
                        <div className="mt-3 text-xs text-yellow-700">
                            <strong>Nota:</strong> El "Balance Total" incluye TODAS las transacciones históricas. El "Balance Mes" solo incluye este mes.
                        </div>
                    </div>
                )}

                {/* Lista de metas */}
                {savingsGoals && savingsGoals.length > 0 ? (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-gray-900">Mis Metas</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {savingsGoals.map((goal) => (
                                <SavingsGoalCard key={goal.id} goal={goal} />
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-12 bg-white/70 backdrop-blur-md rounded-3xl shadow-xl">
                        <div className="text-6xl mb-4">🎯</div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">
                            ¡Comienza a ahorrar!
                        </h3>
                        <p className="text-gray-600 mb-6 max-w-md mx-auto">
                            Define tus metas de ahorro y alcanza tus objetivos financieros paso a paso.
                        </p>
                        <button
                            onClick={() => setShowCreateForm(true)}
                            className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                        >
                            Crear mi primera meta
                        </button>
                    </div>
                )}

                {/* Modal para crear nueva meta */}
                <CreateSavingsGoalModal
                    isOpen={showCreateForm}
                    onClose={() => setShowCreateForm(false)}
                />
            </div>
        </div>
    );
}
