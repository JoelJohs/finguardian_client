import { useInfiniteQuery } from '@tanstack/react-query';
import api from '../api/client';

interface Transaction {
    id: string;
    description: string;
    amount: number | string; // Puede venir como string desde el backend
    type: 'income' | 'expense';
    category: {
        name: string;
        icon?: string;
        color?: string;
    };
    created_at: string;
}

interface TransactionsResponse {
    data: Transaction[];
    page: number;
    total: number;
    lastPage: number;
}

export function useTransactions(pageSize = 20) {
    return useInfiniteQuery<TransactionsResponse>({
        queryKey: ['transactions'],
        queryFn: async ({ pageParam = 1 }) => {
            const response = await api.get('/api/transactions', {
                params: { page: pageParam, limit: pageSize }
            });
            return response.data as TransactionsResponse;
        },
        getNextPageParam: (lastPage) =>
            lastPage.page < lastPage.lastPage ? lastPage.page + 1 : undefined,
        initialPageParam: 1,
    });
}
