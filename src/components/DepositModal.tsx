import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { useSavingsGoalMutations, useSavingsStats } from '../hooks/useSavingsGoals';
import type { SavingsGoal } from '../hooks/useSavingsGoals';

interface DepositModalProps {
    goal: SavingsGoal;
    type: 'deposit' | 'withdraw';
    isOpen: boolean;
    onClose: () => void;
}

export default function DepositModal({ goal, type, isOpen, onClose }: DepositModalProps) {
    const [amount, setAmount] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { deposit, withdraw } = useSavingsGoalMutations();
    const { data: stats } = useSavingsStats();

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const numAmount = Number(amount);
        if (isNaN(numAmount) || numAmount <= 0) {
            toast.error('Por favor ingresa un monto válido');
            return;
        }

        if (type === 'withdraw' && numAmount > Number(goal.current_amount)) {
            toast.error('No puedes retirar más dinero del que tienes ahorrado');
            return;
        }

        if (type === 'deposit' && stats) {
            // Calcular dinero disponible para esta meta específica
            const availableForThisGoal = Number(stats.availableToSpend) + Number(goal.current_amount);
            if (numAmount > availableForThisGoal) {
                toast.error(`No tienes suficiente dinero disponible. Disponible: $${availableForThisGoal.toFixed(2)}`);
                return;
            }

            // Verificar que no exceda la meta
            const remaining = Number(goal.target_amount) - Number(goal.current_amount);
            if (numAmount > remaining) {
                toast.error(`Solo puedes depositar $${remaining.toFixed(2)} más para completar esta meta`);
                return;
            }
        }

        setIsLoading(true);

        try {
            if (type === 'deposit') {
                await deposit.mutateAsync({ goalId: goal.id, amount: numAmount });
            } else {
                await withdraw.mutateAsync({ goalId: goal.id, amount: numAmount });
            }

            setAmount('');
            onClose();
        } catch (error) {
            // El error ya es manejado por las mutaciones con toast
            console.error('Error en la operación:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const maxWithdraw = Number(goal.current_amount);
    const maxDeposit = stats ? Math.min(
        Number(goal.target_amount) - Number(goal.current_amount),
        Number(stats.availableToSpend) + Number(goal.current_amount)
    ) : Number(goal.target_amount) - Number(goal.current_amount);

    const wouldComplete = type === 'deposit' &&
        Number(goal.current_amount) + Number(amount || '0') >= Number(goal.target_amount);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl p-6 w-full max-w-md transform animate-in slide-in-from-bottom-4 duration-300">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-xl font-bold text-gray-900">
                            {type === 'deposit' ? 'Depositar dinero' : 'Retirar dinero'}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                            Meta: {goal.name}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Información actual */}
                <div className="bg-gray-50 rounded-xl p-4 mb-6">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Saldo actual:</span>
                        <span className="font-bold text-gray-900">
                            ${Number(goal.current_amount).toFixed(2)}
                        </span>
                    </div>
                    <div className="flex justify-between items-center text-sm mt-2">
                        <span className="text-gray-600">Meta objetivo:</span>
                        <span className="font-bold text-gray-900">
                            ${Number(goal.target_amount).toFixed(2)}
                        </span>
                    </div>
                    {type === 'deposit' && stats && (
                        <div className="flex justify-between items-center text-sm mt-2">
                            <span className="text-gray-600">Disponible para ahorrar:</span>
                            <span className="font-bold text-green-600">
                                ${(Number(stats.availableToSpend) + Number(goal.current_amount)).toFixed(2)}
                            </span>
                        </div>
                    )}
                    {type === 'withdraw' && (
                        <div className="flex justify-between items-center text-sm mt-2">
                            <span className="text-gray-600">Máximo a retirar:</span>
                            <span className="font-bold text-orange-600">
                                ${Number(goal.current_amount).toFixed(2)}
                            </span>
                        </div>
                    )}
                </div>

                {/* Indicador de tipo de operación */}
                <div className="flex justify-center mb-6">
                    <div className={`py-2 px-6 rounded-xl text-sm font-medium ${type === 'deposit'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                        }`}>
                        {type === 'deposit' ? '💰 Depositar dinero' : '💸 Retirar dinero'}
                    </div>
                </div>

                {/* Formulario */}
                <form onSubmit={handleSubmit}>
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Monto {type === 'deposit' ? 'a depositar' : 'a retirar'}
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="text-gray-500 sm:text-sm">$</span>
                            </div>
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                max={type === 'withdraw' ? maxWithdraw : maxDeposit}
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className="block w-full pl-7 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                                placeholder="0.00"
                                required
                            />
                        </div>

                        {/* Botones de acceso rápido */}
                        <div className="flex gap-2 mt-3">
                            {type === 'deposit' ? (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => setAmount((maxDeposit * 0.25).toFixed(2))}
                                        className="flex-1 px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                                    >
                                        25%
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setAmount((maxDeposit * 0.5).toFixed(2))}
                                        className="flex-1 px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                                    >
                                        50%
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setAmount(maxDeposit.toFixed(2))}
                                        className="flex-1 px-3 py-1 text-xs bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                                    >
                                        Máximo
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => setAmount((maxWithdraw * 0.25).toFixed(2))}
                                        className="flex-1 px-3 py-1 text-xs bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors"
                                    >
                                        25%
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setAmount((maxWithdraw * 0.5).toFixed(2))}
                                        className="flex-1 px-3 py-1 text-xs bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors"
                                    >
                                        50%
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setAmount(maxWithdraw.toFixed(2))}
                                        className="flex-1 px-3 py-1 text-xs bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                                    >
                                        Todo
                                    </button>
                                </>
                            )}
                        </div>

                        {type === 'withdraw' ? (
                            <p className="text-xs text-gray-500 mt-2">
                                Máximo disponible: ${maxWithdraw.toFixed(2)}
                            </p>
                        ) : (
                            <p className="text-xs text-gray-500 mt-2">
                                Máximo para esta meta: ${maxDeposit.toFixed(2)}
                            </p>
                        )}
                    </div>

                    {/* Predicción */}
                    {amount && !isNaN(parseFloat(amount)) && (
                        <div className="mb-6 p-4 bg-blue-50 rounded-xl">
                            <h4 className="text-sm font-medium text-blue-900 mb-2">Vista previa:</h4>
                            <div className="text-sm text-blue-800">
                                <div className="flex justify-between">
                                    <span>Nuevo saldo:</span>
                                    <span className="font-bold">
                                        ${(type === 'deposit'
                                            ? Number(goal.current_amount) + Number(amount)
                                            : Number(goal.current_amount) - Number(amount)
                                        ).toFixed(2)}
                                    </span>
                                </div>
                                {wouldComplete && (
                                    <div className="mt-2 p-2 bg-green-100 text-green-800 rounded-lg text-center">
                                        🎉 ¡Completarás tu meta con este depósito!
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Botones */}
                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-4 rounded-xl transition-colors"
                            disabled={isLoading}
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading || !amount}
                            className={`flex-1 font-medium py-3 px-4 rounded-xl transition-all duration-200 ${type === 'deposit'
                                ? 'bg-green-600 hover:bg-green-700 text-white'
                                : 'bg-red-600 hover:bg-red-700 text-white'
                                } disabled:opacity-50 disabled:cursor-not-allowed`}
                        >
                            {isLoading ? (
                                <div className="flex items-center justify-center">
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                    Procesando...
                                </div>
                            ) : (
                                type === 'deposit' ? 'Depositar' : 'Retirar'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
