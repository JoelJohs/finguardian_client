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
    isMoneyUsed?: boolean; // Nuevo campo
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

interface SavingsRecommendation {
    recommendedAmount: number;
    frequency: string;
    frequencyLabel: string;
    remaining: number;
    periodsLeft: number;
    totalDaysLeft: number;
    message: string;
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

export function useSavingsRecommendation(goalId: string | null) {
    return useQuery<SavingsRecommendation>({
        queryKey: ['savings-recommendation', goalId],
        queryFn: async (): Promise<SavingsRecommendation> => {
            if (!goalId) throw new Error('Goal ID is required');
            const response = await api.get(`/api/savings-goals/${goalId}/recommendation`);
            return response.data as SavingsRecommendation;
        },
        enabled: !!goalId, // Solo ejecutar si hay goalId
        staleTime: 2 * 60 * 1000, // 2 minutos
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
            queryClient.invalidateQueries({ queryKey: ['savings-recommendation'] });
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
            queryClient.invalidateQueries({ queryKey: ['savings-recommendation'] });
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

    const markAsUsedMutation = useMutation({
        mutationFn: async (goalId: string) => {
            const response = await api.patch(`/api/savings-goals/${goalId}/mark-used`);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['savings-goals'] });
            queryClient.invalidateQueries({ queryKey: ['savings-stats'] });
            queryClient.invalidateQueries({ queryKey: ['savings-recommendation'] });
            queryClient.invalidateQueries({ queryKey: ['transactions'] }); // Invalidar transacciones por el nuevo gasto
            toast.success('Meta marcada como utilizada y gasto registrado', {
                icon: '✅',
                duration: 4000,
            });
        },
        onError: (error: unknown) => {
            const errorMessage = error instanceof Error
                ? error.message
                : 'Error al marcar como utilizada';
            toast.error(errorMessage);
        },
    });

    const deleteAndRefundMutation = useMutation<{ refundedAmount: number }, unknown, string>({
        mutationFn: async (goalId: string): Promise<{ refundedAmount: number }> => {
            const response = await api.delete(`/api/savings-goals/${goalId}/delete-and-refund`);
            return response.data as { refundedAmount: number };
        },
        onSuccess: (data: { refundedAmount: number }) => {
            queryClient.invalidateQueries({ queryKey: ['savings-goals'] });
            queryClient.invalidateQueries({ queryKey: ['savings-stats'] });
            queryClient.invalidateQueries({ queryKey: ['savings-recommendation'] });
            toast.success(`Meta eliminada. $${Number(data.refundedAmount).toFixed(2)} disponible nuevamente`, {
                icon: '🔄',
                duration: 4000,
            });
        },
        onError: (error: unknown) => {
            const errorMessage = error instanceof Error
                ? error.message
                : 'Error al eliminar la meta';
            toast.error(errorMessage);
        },
    });

    return {
        create: createMutation,
        deposit: depositMutation,
        withdraw: withdrawMutation,
        markAsUsed: markAsUsedMutation,
        deleteAndRefund: deleteAndRefundMutation,
    };
}

export type { SavingsGoal, DepositWithdrawRequest, SavingsStats, SavingsRecommendation };
