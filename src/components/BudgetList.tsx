import { useState } from 'react';
import { useBudgets, useDeleteBudget, type Budget } from '../hooks/useBudgets';
import { Loader } from './Loader';

interface BudgetListProps {
    onEdit?: (budget: Budget) => void;
}

export default function BudgetList({ onEdit }: BudgetListProps) {
    const { data: budgets, isLoading, error } = useBudgets();
    const { mutate: deleteBudget, isPending: isDeleting } = useDeleteBudget();
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const handleDelete = async (id: string, categoryName: string) => {
        if (window.confirm(`¿Estás seguro de que quieres eliminar el presupuesto para "${categoryName}"?`)) {
            setDeletingId(id);
            try {
                await deleteBudget(id);
            } catch (error) {
                console.error('Error al eliminar presupuesto:', error);
            } finally {
                setDeletingId(null);
            }
        }
    };

    const getProgressColor = (percentage: number) => {
        if (percentage <= 50) return 'from-green-500 to-emerald-600';
        if (percentage <= 80) return 'from-yellow-500 to-orange-500';
        return 'from-red-500 to-pink-600';
    };

    const getProgressBgColor = (percentage: number) => {
        if (percentage <= 50) return 'bg-green-100';
        if (percentage <= 80) return 'bg-yellow-100';
        return 'bg-red-100';
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-12">
                <Loader />
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-6">
                <div className="flex items-center space-x-2">
                    <span className="text-red-600">❌</span>
                    <p>Error al cargar los presupuestos. Por favor, intenta de nuevo.</p>
                </div>
            </div>
        );
    }

    if (!budgets || !Array.isArray(budgets) || budgets.length === 0) {
        return (
            <div className="text-center py-12 bg-white/70 backdrop-blur-md rounded-3xl shadow-xl border border-white/20">
                <div className="w-24 h-24 bg-gradient-to-r from-gray-400 to-gray-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <span className="text-4xl">💰</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    No hay presupuestos
                </h3>
                <p className="text-gray-600 mb-6">
                    Aún no tienes presupuestos configurados. ¡Crea tu primer presupuesto para controlar tus gastos!
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {(budgets as Budget[]).map((budget: Budget) => {
                const spent = Number(budget.spent) || 0;
                const limit = Number(budget.limit);
                const percentage = limit > 0 ? (spent / limit) * 100 : 0;
                const remaining = limit - spent;
                const isOverBudget = percentage > 100;

                return (
                    <div
                        key={budget.id}
                        className={`group bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${isOverBudget ? 'border-red-200 bg-red-50/50' : 'border-white/20'
                            }`}
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center space-x-3">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg ${isOverBudget
                                    ? 'bg-gradient-to-r from-red-500 to-pink-600'
                                    : 'bg-gradient-to-r from-indigo-500 to-purple-600'
                                    }`}>
                                    <span className="text-white text-xl">
                                        {budget.category?.icon || '💰'}
                                    </span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">
                                        {budget.category?.name || 'Categoría desconocida'}
                                    </h3>
                                    <p className="text-sm text-gray-600">
                                        Presupuesto {budget.period === 'weekly' ? 'semanal' : 'mensual'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-2">
                                {onEdit && (
                                    <button
                                        onClick={() => onEdit(budget)}
                                        className="p-2 text-gray-400 hover:text-indigo-600 transition-colors duration-200"
                                        title="Editar presupuesto"
                                    >
                                        ✏️
                                    </button>
                                )}
                                <button
                                    onClick={() => handleDelete(budget.id, budget.category?.name || 'esta categoría')}
                                    disabled={isDeleting || deletingId === budget.id}
                                    className="p-2 text-gray-400 hover:text-red-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                    title="Eliminar presupuesto"
                                >
                                    {deletingId === budget.id ? (
                                        <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                                    ) : (
                                        '🗑️'
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Información de gastos */}
                        <div className="mb-4">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-medium text-gray-700">
                                    Gastado: ${spent.toFixed(2)}
                                </span>
                                <span className="text-sm font-medium text-gray-700">
                                    Límite: ${limit.toFixed(2)}
                                </span>
                            </div>

                            {/* Barra de progreso */}
                            <div className={`w-full ${getProgressBgColor(percentage)} rounded-full h-3 shadow-inner`}>
                                <div
                                    className={`bg-gradient-to-r ${getProgressColor(percentage)} h-3 rounded-full shadow-lg transition-all duration-1000`}
                                    style={{ width: `${Math.min(percentage, 100)}%` }}
                                ></div>
                            </div>

                            <div className="flex justify-between items-center mt-2">
                                <span className={`text-sm font-medium ${isOverBudget ? 'text-red-600' : 'text-gray-600'
                                    }`}>
                                    {percentage.toFixed(1)}% utilizado
                                </span>
                                <span className={`text-sm font-medium ${remaining >= 0 ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                    {remaining >= 0 ? `$${remaining.toFixed(2)} restante` : `$${Math.abs(remaining).toFixed(2)} sobrepasado`}
                                </span>
                            </div>
                        </div>

                        {/* Alertas */}
                        {isOverBudget && (
                            <div className="bg-red-100 border border-red-200 rounded-lg p-3">
                                <div className="flex items-center space-x-2">
                                    <span className="text-red-600">⚠️</span>
                                    <p className="text-red-800 text-sm font-medium">
                                        Has sobrepasado tu presupuesto en ${Math.abs(remaining).toFixed(2)}
                                    </p>
                                </div>
                            </div>
                        )}

                        {percentage >= 80 && !isOverBudget && (
                            <div className="bg-yellow-100 border border-yellow-200 rounded-lg p-3">
                                <div className="flex items-center space-x-2">
                                    <span className="text-yellow-600">⚡</span>
                                    <p className="text-yellow-800 text-sm font-medium">
                                        Estás cerca del límite. Te quedan ${remaining.toFixed(2)}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}
