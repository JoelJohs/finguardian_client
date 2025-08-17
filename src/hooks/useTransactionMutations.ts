import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import api from '../api/client';
import type { CreateTransactionDTO, UpdateTransactionDTO } from '../types/transaction';

interface ApiErrorResponse {
    response?: {
        data?: {
            message?: string;
        };
    };
}

export function useAddTransaction() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (payload: CreateTransactionDTO) => {
            const response = await api.post('/api/transactions', payload);
            return response.data;
        },
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['transactions'] });
            qc.invalidateQueries({ queryKey: ['summary'] }); // Invalida todas las summaries
            qc.invalidateQueries({ queryKey: ['categoryStats'] }); // Invalida todas las estadísticas de categoría
            qc.invalidateQueries({ queryKey: ['recentTransactions'] });
            qc.invalidateQueries({ queryKey: ['budgets'] }); // También invalidar presupuestos
            toast.success('Transacción agregada correctamente');
        },
        onError: (error: ApiErrorResponse) => {
            const message = error?.response?.data?.message || 'Error al agregar la transacción';
            toast.error(message);
        }
    });
}

export function useUpdateTransaction() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, ...payload }: UpdateTransactionDTO) => {
            const response = await api.put(`/api/transactions/${id}`, payload);
            return response.data;
        },
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['transactions'] });
            qc.invalidateQueries({ queryKey: ['summary'] }); // Invalida todas las summaries
            qc.invalidateQueries({ queryKey: ['categoryStats'] }); // Invalida todas las estadísticas de categoría
            qc.invalidateQueries({ queryKey: ['recentTransactions'] });
            qc.invalidateQueries({ queryKey: ['budgets'] }); // También invalidar presupuestos
            toast.success('Transacción actualizada correctamente');
        },
        onError: (error: ApiErrorResponse) => {
            const message = error?.response?.data?.message || 'Error al actualizar la transacción';
            toast.error(message);
        }
    });
}

export function useDeleteTransaction() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (id: string) => {
            const response = await api.delete(`/api/transactions/${id}`);
            return response.data;
        },
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['transactions'] });
            qc.invalidateQueries({ queryKey: ['summary'] }); // Invalida todas las summaries
            qc.invalidateQueries({ queryKey: ['categoryStats'] }); // Invalida todas las estadísticas de categoría
            qc.invalidateQueries({ queryKey: ['recentTransactions'] });
            qc.invalidateQueries({ queryKey: ['budgets'] }); // También invalidar presupuestos
            toast.success('Transacción eliminada correctamente');
        },
        onError: (error: ApiErrorResponse) => {
            const message = error?.response?.data?.message || 'Error al eliminar la transacción';
            toast.error(message);
        }
    });
}
