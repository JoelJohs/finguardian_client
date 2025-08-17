import { useQuery } from '@tanstack/react-query';
import api from '../api/client';
import type { Transaction } from '../types/transaction';

export function useRecentTransactions(userId: string | undefined, limit: number = 5) {
    return useQuery<Transaction[]>({
        queryKey: ['recentTransactions', userId, limit],
        queryFn: async (): Promise<Transaction[]> => {
            if (!userId) return [];
            const response = await api.get(`/api/transactions/recent/${userId}?limit=${limit}`);
            return response.data as Transaction[];
        },
        enabled: !!userId,
        staleTime: 1 * 60 * 1000, // 1 minuto - las transacciones recientes deben actualizarse frecuentemente
    });
}
