import { useInfiniteQuery } from '@tanstack/react-query';
import api from '../api/client';

interface Transaction {
    id: string;
    description: string;
    amount: number;
    type: 'income' | 'expense';
    category: {
        name: string;
    };
    created_at: string;
}

interface TransactionsResponse {
    data: Transaction[];
    page: number;
    limit: number;
    total: number;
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
        getNextPageParam: (lastPage, pages) =>
            lastPage.data.length === pageSize ? pages.length + 1 : undefined,
        initialPageParam: 1,
    });
}
