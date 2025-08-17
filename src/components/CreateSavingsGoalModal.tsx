import { useState } from 'react';
import { useSavingsGoalMutations } from '../hooks/useSavingsGoals';

interface CreateSavingsGoalModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CreateSavingsGoalModal({ isOpen, onClose }: CreateSavingsGoalModalProps) {
    const [formData, setFormData] = useState({
        name: '',
        target_amount: '',
        deadline: '',
        frequency: 'monthly'
    });

    const { create } = useSavingsGoalMutations();

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.target_amount || !formData.deadline) {
            return;
        }

        try {
            await create.mutateAsync({
                name: formData.name,
                target_amount: parseFloat(formData.target_amount),
                deadline: formData.deadline,
                frequency: formData.frequency
            });

            // Limpiar formulario y cerrar
            setFormData({
                name: '',
                target_amount: '',
                deadline: '',
                frequency: 'monthly'
            });
            onClose();
        } catch {
            // El error ya es manejado por la mutación
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl p-6 w-full max-w-md transform animate-in slide-in-from-bottom-4 duration-300">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Nueva Meta de Ahorro</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Nombre de la meta */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Nombre de la meta
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Ej: Vacaciones, Casa nueva, Auto..."
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        />
                    </div>

                    {/* Monto objetivo */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Monto objetivo
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-3 text-gray-500">$</span>
                            <input
                                type="number"
                                name="target_amount"
                                value={formData.target_amount}
                                onChange={handleChange}
                                placeholder="0.00"
                                min="1"
                                step="0.01"
                                className="w-full pl-8 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required
                            />
                        </div>
                    </div>

                    {/* Fecha límite */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Fecha límite
                        </label>
                        <input
                            type="date"
                            name="deadline"
                            value={formData.deadline}
                            onChange={handleChange}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        />
                    </div>

                    {/* Frecuencia */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Frecuencia de ahorro
                        </label>
                        <select
                            name="frequency"
                            value={formData.frequency}
                            onChange={handleChange}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="daily">Diario</option>
                            <option value="weekly">Semanal</option>
                            <option value="biweekly">Quincenal</option>
                            <option value="monthly">Mensual</option>
                        </select>
                    </div>

                    {/* Botones */}
                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-2 px-4 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={create.isPending}
                            className="flex-1 py-2 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
                        >
                            {create.isPending ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    Creando...
                                </>
                            ) : (
                                <>
                                    🎯 Crear Meta
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
