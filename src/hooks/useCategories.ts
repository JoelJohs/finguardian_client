import { useQuery } from '@tanstack/react-query';
import api from '../api/client';
import type { Category } from '../types/transaction';

export function useCategories() {
    return useQuery<Category[]>({
        queryKey: ['categories'],
        queryFn: async (): Promise<Category[]> => {
            const response = await api.get('/api/categories');
            return response.data as Category[];
        },
        staleTime: 5 * 60 * 1000, // 5 minutos - las categorías no cambian frecuentemente
    });
}
