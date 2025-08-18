import { useState } from 'react';
import { useSavingsGoalMutations } from '../hooks/useSavingsGoals';
import type { SavingsGoal } from '../hooks/useSavingsGoals';

interface CompletedSavingsCardProps {
    goal: SavingsGoal;
}

export default function CompletedSavingsCard({ goal }: CompletedSavingsCardProps) {
    const [showActions, setShowActions] = useState(false);
    const { markAsUsed, deleteAndRefund } = useSavingsGoalMutations();

    const completedDate = goal.completedAt ? new Date(goal.completedAt).toLocaleDateString() : '';
    const currentAmount = Number(goal.current_amount);
    const targetAmount = Number(goal.target_amount);

    const handleMarkAsUsed = () => {
        markAsUsed.mutate(goal.id);
        setShowActions(false);
    };

    const handleDeleteAndRefund = () => {
        if (window.confirm('¿Estás seguro de que quieres eliminar esta meta? El dinero ahorrado estará disponible nuevamente.')) {
            deleteAndRefund.mutate(goal.id);
        }
        setShowActions(false);
    };

    return (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
            <div className="flex items-center justify-between">
                {/* Info principal */}
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-2xl">🎉</span>
                    </div>

                    <div className="flex-1">
                        <div className="flex items-center space-x-2">
                            <h3 className="text-lg font-bold text-gray-900">{goal.name}</h3>
                            {goal.isMoneyUsed && (
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                                    💰 Utilizado
                                </span>
                            )}
                        </div>
                        <p className="text-sm text-gray-600">
                            Completada el {completedDate}
                        </p>
                        <div className="flex items-center space-x-4 mt-1">
                            <span className="text-lg font-bold text-green-600">
                                ${currentAmount.toFixed(2)}
                            </span>
                            <span className="text-sm text-gray-500">
                                de ${targetAmount.toFixed(2)}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Acciones */}
                <div className="flex items-center space-x-2">
                    {!goal.isMoneyUsed && (
                        <>
                            <button
                                onClick={handleMarkAsUsed}
                                disabled={markAsUsed.isPending}
                                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
                            >
                                {markAsUsed.isPending ? '...' : '✅ Marcar como usado'}
                            </button>

                            <button
                                onClick={() => setShowActions(!showActions)}
                                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01" />
                                </svg>
                            </button>
                        </>
                    )}

                    {goal.isMoneyUsed && (
                        <button
                            onClick={handleDeleteAndRefund}
                            disabled={deleteAndRefund.isPending}
                            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
                        >
                            {deleteAndRefund.isPending ? '...' : '🗑️ Eliminar'}
                        </button>
                    )}
                </div>
            </div>

            {/* Menú desplegable */}
            {showActions && !goal.isMoneyUsed && (
                <div className="mt-4 pt-4 border-t border-green-200">
                    <div className="flex space-x-2">
                        <button
                            onClick={handleDeleteAndRefund}
                            disabled={deleteAndRefund.isPending}
                            className="px-3 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
                        >
                            {deleteAndRefund.isPending ? 'Eliminando...' : '🔄 Eliminar y liberar dinero'}
                        </button>
                        <button
                            onClick={() => setShowActions(false)}
                            className="px-3 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                        >
                            Cancelar
                        </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                        💡 Al eliminar, los ${currentAmount.toFixed(2)} volverán a estar disponibles para gastar
                    </p>
                </div>
            )}
        </div>
    );
}
