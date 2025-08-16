import { useQuery } from '@tanstack/react-query';
import api from '../api/client';

interface Summary {
    income: number;
    expense: number;
    balance: number;
    byCategory: { category: string; total: number }[];
}

interface SummaryResponse {
    period: string;
    summary: Summary;
}

export function useSummary(period = 'month') {
    return useQuery<SummaryResponse>({
        queryKey: ['summary', period],
        queryFn: async () => {
            const response = await api.get(`/api/dashboard/summary?period=${period}`);
            return response.data as SummaryResponse;
        },
    });
}