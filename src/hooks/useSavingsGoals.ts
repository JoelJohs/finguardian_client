import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/client';
import toast from 'react-hot-toast';

interface SavingsGoal {
    id: string;
    name: string;
    target_amount: number;
    current_amount: number;
    deadline: string;
    frequency: string;
    isDeleted: boolean;
    completedAt?: string;
    created_at: string;
}

interface DepositWithdrawRequest {
    goalId: string;
    amount: number;
    type: 'deposit' | 'withdraw';
}

interface SavingsStats {
    totalGoals: number;
    completedGoals: number;
    totalSaved: number;
    totalTargetAmount: number;
    totalBalance: number;
    availableToSpend: number;
    savingsPercentage: number;
}

export function useSavingsGoals() {
    return useQuery<SavingsGoal[]>({
        queryKey: ['savings-goals'],
        queryFn: async (): Promise<SavingsGoal[]> => {
            const response = await api.get('/api/savings-goals');
            return response.data as SavingsGoal[];
        },
        staleTime: 5 * 60 * 1000, // 5 minutos
    });
}

export function useSavingsStats() {
    return useQuery<SavingsStats>({
        queryKey: ['savings-stats'],
        queryFn: async (): Promise<SavingsStats> => {
            const response = await api.get('/api/savings-goals/stats');
            return response.data as SavingsStats;
        },
        staleTime: 5 * 60 * 1000, // 5 minutos
    });
}

export function useSavingsGoalMutations() {
    const queryClient = useQueryClient();

    const createMutation = useMutation({
        mutationFn: async (data: { name: string; target_amount: number; deadline: string; frequency: string }) => {
            const response = await api.post('/api/savings-goals', data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['savings-goals'] });
            queryClient.invalidateQueries({ queryKey: ['savings-stats'] });
            toast.success('¡Meta de ahorro creada exitosamente!', {
                icon: '🎯',
                duration: 4000,
            });
        },
        onError: (error: unknown) => {
            const errorMessage = error instanceof Error
                ? error.message
                : 'Error al crear la meta de ahorro';
            toast.error(errorMessage);
        },
    });

    const depositMutation = useMutation({
        mutationFn: async ({ goalId, amount }: { goalId: string; amount: number }) => {
            const response = await api.patch(`/api/savings-goals/${goalId}/deposit`, {
                amount
            });
            return response.data;
        },
        onSuccess: (_, { amount }) => {
            queryClient.invalidateQueries({ queryKey: ['savings-goals'] });
            queryClient.invalidateQueries({ queryKey: ['savings-stats'] });
            toast.success(`¡Depósito de $${amount.toLocaleString()} realizado exitosamente!`, {
                icon: '💰',
                duration: 4000,
            });
        },
        onError: (error: unknown) => {
            const errorMessage = error instanceof Error
                ? error.message
                : 'Error al realizar el depósito';
            toast.error(errorMessage);
        },
    });

    const withdrawMutation = useMutation({
        mutationFn: async ({ goalId, amount }: { goalId: string; amount: number }) => {
            const response = await api.patch(`/api/savings-goals/${goalId}/withdraw`, {
                amount
            });
            return response.data;
        },
        onSuccess: (_, { amount }) => {
            queryClient.invalidateQueries({ queryKey: ['savings-goals'] });
            queryClient.invalidateQueries({ queryKey: ['savings-stats'] });
            toast.success(`¡Retiro de $${amount.toLocaleString()} realizado exitosamente!`, {
                icon: '📤',
                duration: 4000,
            });
        },
        onError: (error: unknown) => {
            const errorMessage = error instanceof Error
                ? error.message
                : 'Error al realizar el retiro';
            toast.error(errorMessage);
        },
    });

    return {
        create: createMutation,
        deposit: depositMutation,
        withdraw: withdrawMutation,
    };
}

export type { SavingsGoal, DepositWithdrawRequest, SavingsStats };
