import { useQuery } from '@tanstack/react-query';
import api from '../api/client';

interface DashboardSummary {
    income: number;
    expense: number;
    balance: number;
    byCategory: { category: string; total: number }[];
}

interface DashboardResponse {
    period: string;
    summary: DashboardSummary;
}

export function useDashboardSummary(period: 'today' | 'week' | 'month' = 'month') {
    return useQuery<DashboardResponse>({
        queryKey: ['dashboard-summary', period],
        queryFn: async (): Promise<DashboardResponse> => {
            const response = await api.get(`/api/dashboard/summary?period=${period}`);
            return response.data as DashboardResponse;
        },
        staleTime: 5 * 60 * 1000, // 5 minutos
    });
}

// Hook para obtener el balance total histórico (todas las transacciones)
export function useTotalBalance() {
    return useQuery<{ totalBalance: number }>({
        queryKey: ['total-balance'],
        queryFn: async (): Promise<{ totalBalance: number }> => {
            // Usar el endpoint de savings stats que ya calcula el balance total
            const response = await api.get('/api/savings-goals/stats');
            const data = response.data as { totalBalance: number };
            return { totalBalance: data.totalBalance };
        },
        staleTime: 5 * 60 * 1000, // 5 minutos
    });
}

export type { DashboardSummary, DashboardResponse };
