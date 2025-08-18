import { useState, useRef, useEffect } from 'react';
import { ProgressCircle } from '../molecules/ProgressCircle';
import DepositModal from './DepositModal';
import SavingsRecommendationCard from './SavingsRecommendationCard';
import { useSavingsGoalMutations } from '../hooks/useSavingsGoals';
import type { SavingsGoal } from '../hooks/useSavingsGoals';

interface SavingsGoalCardProps {
    goal: SavingsGoal;
}

export default function SavingsGoalCard({ goal }: SavingsGoalCardProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState<'deposit' | 'withdraw'>('deposit');
    const [showOptionsMenu, setShowOptionsMenu] = useState(false);

    const { markAsUsed, deleteAndRefund } = useSavingsGoalMutations();
    const optionsMenuRef = useRef<HTMLDivElement>(null);

    // Click outside handler for options menu
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (optionsMenuRef.current && !optionsMenuRef.current.contains(event.target as Node)) {
                setShowOptionsMenu(false);
            }
        }

        if (showOptionsMenu) {
            document.addEventListener('mousedown', handleClickOutside);
            return () => document.removeEventListener('mousedown', handleClickOutside);
        }
    }, [showOptionsMenu]);

    // Convertir a números para asegurar las operaciones matemáticas
    const currentAmount = Number(goal.current_amount);
    const targetAmount = Number(goal.target_amount);

    const remaining = targetAmount - currentAmount;
    const percentage = targetAmount > 0 ? (currentAmount / targetAmount) * 100 : 0;
    const isCompleted = goal.completedAt || currentAmount >= targetAmount;

    // Calcular días restantes hasta la fecha límite
    const deadline = new Date(goal.deadline);
    const today = new Date();
    const daysRemaining = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    const handleDeposit = () => {
        setModalType('deposit');
        setIsModalOpen(true);
    };

    const handleWithdraw = () => {
        setModalType('withdraw');
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleToggleOptions = () => {
        setShowOptionsMenu(!showOptionsMenu);
    };

    const handleMarkAsUsed = () => {
        if (window.confirm('¿Estás seguro de marcar esta meta como utilizada? Esto registrará un gasto por el monto ahorrado.')) {
            markAsUsed.mutate(goal.id);
        }
        setShowOptionsMenu(false);
    };

    const handleDeleteAndRefund = () => {
        if (window.confirm('¿Estás seguro de eliminar esta meta? El dinero ahorrado volverá a estar disponible.')) {
            deleteAndRefund.mutate(goal.id);
        }
        setShowOptionsMenu(false);
    };

    return (
        <>
            <div className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-lg hover:scale-105 transition-all duration-300 transform">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-1">{goal.name}</h3>
                    </div>

                    <div className="flex items-center gap-2">
                        {isCompleted && (
                            <div className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full animate-pulse">
                                ¡Completado!
                            </div>
                        )}

                        <div className="relative" ref={optionsMenuRef}>
                            <button
                                onClick={handleToggleOptions}
                                className="p-1.5 rounded-full hover:bg-gray-100 transition-colors"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-500">
                                    <circle cx="12" cy="12" r="1" />
                                    <circle cx="12" cy="5" r="1" />
                                    <circle cx="12" cy="19" r="1" />
                                </svg>
                            </button>

                            {showOptionsMenu && (
                                <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                                    <div className="py-1">
                                        <button
                                            onClick={handleMarkAsUsed}
                                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                        >
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-green-600">
                                                <path d="m9 12 2 2 4-4" />
                                                <circle cx="12" cy="12" r="9" />
                                            </svg>
                                            Marcar como utilizado
                                        </button>
                                        <button
                                            onClick={handleDeleteAndRefund}
                                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                                        >
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="m3 6 3 0" />
                                                <path d="m19 6-3 0" />
                                                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                                                <rect width="12" height="12" x="6" y="8" rx="2" />
                                                <path d="m10 12 4 0" />
                                            </svg>
                                            Eliminar y liberar dinero
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Progress Circle with Animation */}
                <div className="flex justify-center mb-4">
                    <div className="transform hover:scale-110 transition-transform duration-300">
                        <ProgressCircle
                            current={currentAmount}
                            target={targetAmount}
                            size={100}
                            strokeWidth={6}
                            animated={true}
                        />
                    </div>
                </div>

                {/* Información adicional */}
                <div className="space-y-3">
                    {!isCompleted && (
                        <>
                            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-3 border border-blue-100">
                                <p className="text-sm font-medium text-blue-800">
                                    ${remaining.toFixed(2)} restantes
                                </p>
                                {daysRemaining > 0 && (
                                    <p className="text-xs text-blue-600">
                                        ~${Math.ceil(remaining / daysRemaining).toFixed(2)} por día
                                    </p>
                                )}
                            </div>

                            {/* Recomendación de ahorro */}
                            <SavingsRecommendationCard goal={goal} />
                        </>
                    )}

                    <div className="flex justify-between items-center text-sm hover:bg-gray-50 p-2 rounded transition-colors">
                        <span className="text-gray-600">Meta:</span>
                        <span className="font-semibold text-gray-900">
                            ${goal.target_amount.toLocaleString()}
                        </span>
                    </div>

                    <div className="flex justify-between items-center text-sm hover:bg-gray-50 p-2 rounded transition-colors">
                        <span className="text-gray-600">Progreso:</span>
                        <span className="font-semibold text-gray-900">
                            {percentage.toFixed(1)}%
                        </span>
                    </div>

                    <div className="flex justify-between items-center text-sm hover:bg-gray-50 p-2 rounded transition-colors">
                        <span className="text-gray-600">Fecha límite:</span>
                        <span className="font-semibold text-gray-900">
                            {deadline.toLocaleDateString('es-ES')}
                        </span>
                    </div>
                </div>

                {/* Actions */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex gap-2">
                        <button
                            onClick={handleDeposit}
                            className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white text-sm font-medium py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-sm hover:shadow-md"
                        >
                            💰 Agregar dinero
                        </button>
                        {goal.current_amount > 0 && (
                            <button
                                onClick={handleWithdraw}
                                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
                            >
                                📤 Retirar
                            </button>
                        )}
                        <button className="px-3 py-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-200">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Modal para depósitos/retiros */}
            {isModalOpen && (
                <DepositModal
                    goal={goal}
                    type={modalType}
                    isOpen={isModalOpen}
                    onClose={handleCloseModal}
                />
            )}
        </>
    );
}
