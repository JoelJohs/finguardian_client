import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

interface UseSummaryData {
    balance: number;
    monthlyIncome: number;
    monthlyExpenses: number;
    monthlySavings: number;
}

export const useSummary = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState<UseSummaryData | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchSummaryData = async () => {
            try {
                setIsLoading(true);
                setError(null);

                // Simular llamada a la API
                await new Promise(resolve => setTimeout(resolve, 2000));

                // Datos simulados - en una app real esto vendría de tu API
                const summaryData: UseSummaryData = {
                    balance: 12345.67,
                    monthlyIncome: 3450.00,
                    monthlyExpenses: 2187.43,
                    monthlySavings: 1262.57
                };

                setData(summaryData);
                toast.success('Datos del resumen cargados exitosamente');

            } catch (err) {
                const errorMessage = 'Error al cargar los datos del resumen';
                setError(errorMessage);
                toast.error(errorMessage);
            } finally {
                setIsLoading(false);
            }
        };

        fetchSummaryData();
    }, []);

    return { isLoading, data, error };
};
