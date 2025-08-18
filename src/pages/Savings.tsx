import { useState } from 'react';
import { useSavingsGoals, useSavingsStats } from '../hooks/useSavingsGoals';
import { Loader } from '../components/Loader';
import SavingsGoalCard from '../components/SavingsGoalCard';
import CompletedSavingsCard from '../components/CompletedSavingsCard';
import CreateSavingsGoalModal from '../components/CreateSavingsGoalModal';

export default function SavingsPage() {
    const { data: savingsGoals, isLoading, error } = useSavingsGoals();
    const { data: stats, isLoading: statsLoading } = useSavingsStats();
    const [showCreateForm, setShowCreateForm] = useState(false);

    // Separar metas activas y completadas (excluyendo las eliminadas)
    const activeGoals = savingsGoals?.filter(goal => !goal.completedAt && !goal.isDeleted) || [];
    const completedGoals = savingsGoals?.filter(goal => goal.completedAt && !goal.isDeleted) || [];

    if (isLoading || statsLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center">
                <Loader />
            </div>
        );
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
                                    ${Number(stats.totalSaved).toFixed(2)}
                                </div>
                                <div className="text-sm text-gray-600 mt-1">💰 Total Ahorrado</div>
                            </div>
                        </div>

                        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-orange-600">
                                    ${Number(stats.totalTargetAmount).toFixed(2)}
                                </div>
                                <div className="text-sm text-gray-600 mt-1">🎯 Meta Total</div>
                            </div>
                        </div>

                        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-gray-700">
                                    ${Number(stats.totalBalance).toFixed(2)}
                                </div>
                                <div className="text-sm text-gray-600 mt-1">💳 Balance Total</div>
                            </div>
                        </div>

                        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
                            <div className="text-center">
                                <div className={`text-2xl font-bold ${Number(stats.availableToSpend) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    ${Number(stats.availableToSpend).toFixed(2)}
                                </div>
                                <div className="text-sm text-gray-600 mt-1">💸 Disponible</div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Metas Activas */}
                {activeGoals && activeGoals.length > 0 && (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-gray-900">Metas Activas</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {activeGoals.map((goal) => (
                                <SavingsGoalCard key={goal.id} goal={goal} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Metas Completadas */}
                {completedGoals && completedGoals.length > 0 && (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                            <span className="mr-2">🏆</span>
                            Metas Completadas
                        </h2>
                        <div className="space-y-4">
                            {completedGoals.map((goal) => (
                                <CompletedSavingsCard key={goal.id} goal={goal} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Mensaje cuando no hay metas */}
                {(!activeGoals || activeGoals.length === 0) && (!completedGoals || completedGoals.length === 0) && (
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
