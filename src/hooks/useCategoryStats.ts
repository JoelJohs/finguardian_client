import { useQuery } from '@tanstack/react-query';
import api from '../api/client';
import type { Category } from '../types/transaction';

interface CategoryStats {
    categoryId: string;
    categoryName: string;
    categoryIcon: string;
    categoryColor: string;
    categoryType: 'income' | 'expense';
    totalAmount: number | string; // Puede venir como string desde el backend
    transactionCount: number | string; // Puede venir como string desde el backend
}

export function useCategoryStats(userId: string | undefined) {
    return useQuery<CategoryStats[]>({
        queryKey: ['categoryStats', userId],
        queryFn: async (): Promise<CategoryStats[]> => {
            if (!userId) return [];
            const response = await api.get(`/api/categories/stats/${userId}`);
            return response.data as CategoryStats[];
        },
        enabled: !!userId,
        staleTime: 2 * 60 * 1000, // 2 minutos - las estadísticas pueden cambiar frecuentemente
    });
}

export function useCategoriesByType(type: 'income' | 'expense') {
    return useQuery<Category[]>({
        queryKey: ['categories', type],
        queryFn: async (): Promise<Category[]> => {
            const response = await api.get(`/api/categories/${type}`);
            return response.data as Category[];
        },
        staleTime: 5 * 60 * 1000, // 5 minutos - las categorías no cambian frecuentemente
    });
}
