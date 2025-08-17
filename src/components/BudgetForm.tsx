import { useForm } from 'react-hook-form';
import { useCategories } from '../hooks/useCategories';
import { useAddBudget, useUpdateBudget, type BudgetPayload, type Budget } from '../hooks/useBudgets';
import { Loader } from './Loader';
import { useEffect } from 'react';

interface BudgetFormProps {
    budget?: Budget | null;
    onSuccess?: () => void;
    onCancel?: () => void;
}

export default function BudgetForm({ budget, onSuccess, onCancel }: BudgetFormProps) {
    const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm<BudgetPayload>();
    const { mutate: addBudget, isPending: isAdding } = useAddBudget();
    const { mutate: updateBudget, isPending: isUpdating } = useUpdateBudget();
    const { data: categories, isLoading: categoriesLoading } = useCategories();

    const isEditing = !!budget;
    const isPending = isAdding || isUpdating;

    // Cargar datos del presupuesto cuando se edita
    useEffect(() => {
        if (budget) {
            setValue('categoryId', budget.categoryId);
            setValue('limit', budget.limit);
            setValue('period', budget.period);
        }
    }, [budget, setValue]);

    const onSubmit = async (data: BudgetPayload) => {
        try {
            if (isEditing && budget) {
                await updateBudget({
                    id: budget.id,
                    categoryId: data.categoryId,
                    limit: Number(data.limit),
                    period: data.period
                });
            } else {
                await addBudget({
                    categoryId: data.categoryId,
                    limit: Number(data.limit),
                    period: data.period
                });
            }
            reset();
            onSuccess?.();
        } catch (error) {
            console.error('Error al guardar presupuesto:', error);
        }
    };

    if (categoriesLoading) {
        return (
            <div className="flex items-center justify-center p-8">
                <Loader />
            </div>
        );
    }

    // Filtrar solo categorías de gastos para presupuestos
    const expenseCategories = categories?.filter(cat => cat.type === 'expense') || [];

    return (
        <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/20">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        {isEditing ? 'Editar Presupuesto' : 'Crear Presupuesto'}
                    </h2>
                    <p className="text-gray-600 text-sm mt-1">
                        {isEditing ? 'Modifica los límites de gasto' : 'Define límites de gasto para tus categorías'}
                    </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-white text-xl">💰</span>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Selección de Categoría */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Categoría de Gasto
                    </label>
                    <select
                        {...register('categoryId', { required: 'Selecciona una categoría' })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 bg-white/50 backdrop-blur-sm disabled:opacity-50"
                        disabled={isPending || isEditing}
                    >
                        <option value="">Selecciona una categoría</option>
                        {expenseCategories.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.icon ? `${category.icon} ` : ''}
                                {category.name}
                            </option>
                        ))}
                    </select>
                    {errors.categoryId && (
                        <p className="text-red-500 text-sm mt-1">{errors.categoryId.message}</p>
                    )}
                </div>

                {/* Límite de Presupuesto */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Límite de Presupuesto ($)
                    </label>
                    <input
                        {...register('limit', {
                            required: 'El límite es requerido',
                            min: { value: 0.01, message: 'El límite debe ser mayor a 0' },
                            valueAsNumber: true
                        })}
                        type="number"
                        step="0.01"
                        min="0.01"
                        placeholder="0.00"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                        disabled={isPending}
                    />
                    {errors.limit && (
                        <p className="text-red-500 text-sm mt-1">{errors.limit.message}</p>
                    )}
                </div>

                {/* Periodo */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Periodo
                    </label>
                    <select
                        {...register('period', { required: 'Selecciona un periodo' })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                        disabled={isPending}
                    >
                        <option value="">Selecciona un periodo</option>
                        <option value="weekly">📅 Semanal</option>
                        <option value="monthly">🗓️ Mensual</option>
                    </select>
                    {errors.period && (
                        <p className="text-red-500 text-sm mt-1">{errors.period.message}</p>
                    )}
                </div>

                {/* Botones */}
                <div className="flex gap-4 pt-4">
                    <button
                        type="submit"
                        disabled={isPending || isSubmitting}
                        className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                        {isPending ? (
                            <div className="flex items-center justify-center space-x-2">
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                <span>Guardando...</span>
                            </div>
                        ) : (
                            `💾 ${isEditing ? 'Actualizar Presupuesto' : 'Guardar Presupuesto'}`
                        )}
                    </button>

                    {onCancel && (
                        <button
                            type="button"
                            onClick={onCancel}
                            disabled={isPending}
                            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Cancelar
                        </button>
                    )}
                </div>
            </form>

            {expenseCategories.length === 0 && (
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                    <div className="flex items-center space-x-2">
                        <span className="text-yellow-600">⚠️</span>
                        <p className="text-yellow-800 text-sm">
                            No hay categorías de gastos disponibles.
                            <span className="font-medium"> Crea categorías de gastos primero para poder establecer presupuestos.</span>
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
