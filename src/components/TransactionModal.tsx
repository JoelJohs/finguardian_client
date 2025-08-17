import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { useAddTransaction, useUpdateTransaction } from '../hooks/useTransactionMutations';
import { useCategories } from '../hooks/useCategories';
import type { CreateTransactionDTO, Transaction, Category } from '../types/transaction';
import { Loader } from './Loader';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    transaction?: Transaction; // Para editar
}

export default function TransactionModal({ isOpen, onClose, transaction }: Props) {
    const { register, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm<CreateTransactionDTO>({
        defaultValues: transaction ? {
            description: transaction.description,
            amount: transaction.amount,
            type: transaction.type,
            categoryId: transaction.categoryId
        } : undefined
    });

    const { data: categories, isLoading: categoriesLoading } = useCategories();
    const { mutate: addTransaction, isPending: isAdding } = useAddTransaction();
    const { mutate: updateTransaction, isPending: isUpdating } = useUpdateTransaction();

    // Observar el tipo seleccionado para filtrar categorías
    const selectedType = watch('type');

    const isPending = isAdding || isUpdating;
    const isEditing = !!transaction;

    // Filtrar categorías según el tipo seleccionado
    const filteredCategories = selectedType
        ? (categories as Category[])?.filter(category => category.type === selectedType)
        : [];

    // Resetear categoría cuando cambie el tipo
    useEffect(() => {
        if (selectedType && !isEditing) {
            setValue('categoryId', '');
        }
    }, [selectedType, setValue, isEditing]);

    const onSubmit = (data: CreateTransactionDTO) => {
        if (isEditing) {
            updateTransaction({ id: transaction.id, ...data });
        } else {
            addTransaction(data);
        }
        reset();
        onClose();
    };

    const handleClose = () => {
        reset();
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white/95 backdrop-blur-md rounded-3xl w-full max-w-md shadow-2xl border border-white/20 overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-white">
                    <h2 className="text-2xl font-bold">
                        {isEditing ? 'Editar Transacción' : 'Nueva Transacción'}
                    </h2>
                    <p className="text-blue-100 mt-1">
                        {isEditing ? 'Modifica los datos de la transacción' : 'Registra una nueva operación financiera'}
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
                    {/* Descripción */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Descripción
                        </label>
                        <input
                            {...register('description', {
                                required: 'La descripción es obligatoria',
                                minLength: { value: 3, message: 'Mínimo 3 caracteres' }
                            })}
                            placeholder="Ej. Compra en supermercado"
                            className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-gray-50 focus:bg-white"
                        />
                        {errors.description && (
                            <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
                        )}
                    </div>

                    {/* Monto */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Monto
                        </label>
                        <input
                            {...register('amount', {
                                required: 'El monto es obligatorio',
                                min: { value: 0.01, message: 'El monto debe ser mayor a 0' },
                                valueAsNumber: true
                            })}
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-gray-50 focus:bg-white"
                        />
                        {errors.amount && (
                            <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>
                        )}
                    </div>

                    {/* Tipo */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Tipo de transacción
                        </label>
                        <select
                            {...register('type', { required: 'Selecciona un tipo' })}
                            className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-gray-50 focus:bg-white"
                        >
                            <option value="">Seleccionar tipo</option>
                            <option value="expense">💸 Gasto</option>
                            <option value="income">💰 Ingreso</option>
                        </select>
                        {errors.type && (
                            <p className="text-red-500 text-sm mt-1">{errors.type.message}</p>
                        )}
                    </div>

                    {/* Categoría */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Categoría
                        </label>
                        {categoriesLoading ? (
                            <div className="flex items-center justify-center py-3">
                                <Loader />
                            </div>
                        ) : (
                            <select
                                {...register('categoryId', { required: 'Selecciona una categoría' })}
                                className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-gray-50 focus:bg-white"
                            >
                                <option value="">
                                    {selectedType ? 'Seleccionar categoría' : 'Primero selecciona un tipo'}
                                </option>
                                {filteredCategories?.map((category) => (
                                    <option key={category.id} value={category.id}>
                                        {category.icon} {category.name}
                                    </option>
                                ))}
                            </select>
                        )}
                        {errors.categoryId && (
                            <p className="text-red-500 text-sm mt-1">{errors.categoryId.message}</p>
                        )}
                        {selectedType && filteredCategories?.length === 0 && !categoriesLoading && (
                            <p className="text-amber-600 text-sm mt-1">
                                No hay categorías disponibles para {selectedType === 'expense' ? 'gastos' : 'ingresos'}
                            </p>
                        )}
                    </div>

                    {/* Botones */}
                    <div className="flex gap-3 pt-4">
                        <button
                            type="submit"
                            disabled={isPending}
                            className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 rounded-2xl font-semibold hover:from-blue-700 hover:to-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:transform-none"
                        >
                            {isPending ? (
                                <span className="flex items-center justify-center">
                                    <Loader />
                                    <span className="ml-2">Guardando...</span>
                                </span>
                            ) : (
                                isEditing ? 'Actualizar' : 'Guardar'
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={handleClose}
                            disabled={isPending}
                            className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-2xl font-semibold hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                        >
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
