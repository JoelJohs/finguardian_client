import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/client';

// Tipos para presupuestos
export interface Budget {
    id: string;
    categoryId: string;
    limit: number;
    period: 'monthly' | 'weekly';
    category?: {
        id: string;
        name: string;
        icon?: string;
        color?: string;
    };
    spent: number; // Ahora es requerido y viene del backend
    createdAt: string;
    updatedAt: string;
}

export interface BudgetPayload {
    categoryId: string;
    limit: number;
    period: 'monthly' | 'weekly';
}

// Hook para obtener todos los presupuestos
export function useBudgets() {
    return useQuery<Budget[]>({
        queryKey: ['budgets'],
        queryFn: async (): Promise<Budget[]> => {
            const response = await api.get('/api/budgets');
            return response.data as Budget[];
        }
    });
}

// Hook para agregar un nuevo presupuesto
export function useAddBudget() {
    const queryClient = useQueryClient();
    return useMutation<Budget, Error, BudgetPayload>({
        mutationFn: async (payload: BudgetPayload): Promise<Budget> => {
            const response = await api.post('/api/budgets', payload);
            return response.data as Budget;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['budgets'] });
            queryClient.invalidateQueries({ queryKey: ['categoryStats'] }); // Para actualizar gastos vs presupuesto
        },
    });
}

// Hook para actualizar un presupuesto
export function useUpdateBudget() {
    const queryClient = useQueryClient();
    return useMutation<Budget, Error, { id: string } & Partial<BudgetPayload>>({
        mutationFn: async ({ id, ...payload }: { id: string } & Partial<BudgetPayload>): Promise<Budget> => {
            const response = await api.put(`/api/budgets/${id}`, payload);
            return response.data as Budget;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['budgets'] });
            queryClient.invalidateQueries({ queryKey: ['categoryStats'] }); // Para actualizar gastos vs presupuesto
        },
    });
}

// Hook para eliminar un presupuesto
export function useDeleteBudget() {
    const queryClient = useQueryClient();
    return useMutation<void, Error, string>({
        mutationFn: async (id: string): Promise<void> => {
            await api.delete(`/api/budgets/${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['budgets'] });
            queryClient.invalidateQueries({ queryKey: ['categoryStats'] }); // Para actualizar gastos vs presupuesto
        },
    });
}

// Hook para obtener un presupuesto específico
export function useBudget(id: string) {
    return useQuery<Budget>({
        queryKey: ['budgets', id],
        queryFn: async (): Promise<Budget> => {
            const response = await api.get(`/api/budgets/${id}`);
            return response.data as Budget;
        },
        enabled: !!id,
    });
}
