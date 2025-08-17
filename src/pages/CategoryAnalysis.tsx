import { useState, useMemo } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { useCategories } from '../hooks/useCategories';
import { useCategoryStats } from '../hooks/useCategoryStats';
import { useAuth } from '../hooks/useAuth';
import { Loader } from '../components/Loader';

// Componentes de gráficos
import CategoryPieChart from '../components/CategoryPieChart';
import CategoryTrendChart from '../components/CategoryTrendChart';
import AIFinancialTip from '../components/AIFinancialTip';
import AIFinancialPredictions from '../components/AIFinancialPredictions';

// Usar la interfaz del hook useTransactions que tiene la estructura correcta
interface ApiTransaction {
    id: string;
    description: string;
    amount: number | string;
    type: 'income' | 'expense';
    category: {
        name: string;
        icon?: string;
        color?: string;
    };
    created_at: string;
}

interface TrendItem {
    period: string;
    amount: number;
    change: number;
}

interface TopTransaction {
    id: string;
    amount: number;
    description: string;
    category: string;
    date: string;
}

interface CategoryAnalytics {
    totalByCategory: { [key: string]: number };
    percentageByCategory: { [key: string]: number };
    trends: TrendItem[];
    insights: Array<{
        icon: string;
        label: string;
        value: string;
        trend?: 'up' | 'down' | 'stable';
    }>;
    topTransactions: TopTransaction[];
}

export default function CategoryAnalysis() {
    const { user } = useAuth();
    const [selectedPeriod, setSelectedPeriod] = useState('month');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const { data: transactions, isLoading: transactionsLoading } = useTransactions();
    const { data: categories, isLoading: categoriesLoading } = useCategories();
    const { data: categoryStats, isLoading: statsLoading } = useCategoryStats(user?.id);

    // Aplanar transacciones para componentes y convertir al tipo esperado
    const flatTransactions = useMemo(() => {
        if (!transactions?.pages || !categories) return [];

        const apiTransactions = transactions.pages.flatMap(page => page.data);

        // Convertir ApiTransaction a Transaction para los componentes
        return apiTransactions.map((tx: ApiTransaction) => {
            // Encontrar el categoryId basado en el nombre de la categoría
            const category = categories.find(cat => cat.name === tx.category?.name);

            return {
                id: tx.id,
                description: tx.description,
                amount: Number(tx.amount), // Convertir a number
                type: tx.type,
                categoryId: category?.id || '', // Agregar categoryId requerido
                userId: '', // Agregar userId requerido (puede ser vacío si no se usa)
                created_at: tx.created_at,
                category: {
                    id: category?.id || '',
                    name: tx.category?.name || 'Otros',
                    icon: tx.category?.icon || category?.icon || '💰', // Valor por defecto
                    color: tx.category?.color || category?.color || '#6B7280', // Valor por defecto
                    type: (category?.type === 'both' ? 'expense' : category?.type) as 'income' | 'expense' || 'expense'
                }
            };
        });
    }, [transactions, categories]);

    // Cálculos de analytics
    const analytics = useMemo((): CategoryAnalytics | null => {
        if (!transactions?.pages || !categories || !categoryStats) return null;

        // Aplanar todas las páginas de transacciones
        const allTransactions = transactions.pages.flatMap(page => page.data);

        // Filtrar por período
        const now = new Date();
        const periodStart = new Date();

        switch (selectedPeriod) {
            case 'week':
                periodStart.setDate(now.getDate() - 7);
                break;
            case 'month':
                periodStart.setMonth(now.getMonth() - 1);
                break;
            case 'quarter':
                periodStart.setMonth(now.getMonth() - 3);
                break;
            case 'year':
                periodStart.setFullYear(now.getFullYear() - 1);
                break;
        }

        const filteredTransactions = allTransactions.filter((tx: ApiTransaction) =>
            new Date(tx.created_at) >= periodStart
        );

        // Calcular totales por categoría
        const totalByCategory: { [key: string]: number } = {};
        const expenseTransactions = filteredTransactions.filter((tx: ApiTransaction) => tx.type === 'expense');

        expenseTransactions.forEach((tx: ApiTransaction) => {
            const categoryName = tx.category?.name || 'Otros';
            totalByCategory[categoryName] = (totalByCategory[categoryName] || 0) + Number(tx.amount);
        });

        // Calcular porcentajes
        const totalExpenses = Object.values(totalByCategory).reduce((sum, amount) => sum + amount, 0);
        const percentageByCategory: { [key: string]: number } = {};

        Object.entries(totalByCategory).forEach(([category, amount]) => {
            percentageByCategory[category] = totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0;
        });

        // Generar insights
        const sortedCategories = Object.entries(totalByCategory)
            .sort(([, a], [, b]) => b - a);

        const topCategory = sortedCategories[0];
        const avgTransaction = totalExpenses / expenseTransactions.length || 0;
        const transactionCount = expenseTransactions.length;

        const insights = [
            {
                icon: '🏆',
                label: 'Categoría Top',
                value: topCategory ? `${topCategory[0]}` : 'N/A'
            },
            {
                icon: '💰',
                label: 'Gasto Total',
                value: `$${totalExpenses.toFixed(2)}`
            },
            {
                icon: '📊',
                label: 'Promedio/Transacción',
                value: `$${avgTransaction.toFixed(2)}`
            },
            {
                icon: '🔢',
                label: 'Total Transacciones',
                value: transactionCount.toString()
            },
            {
                icon: '📈',
                label: 'Categorías Activas',
                value: Object.keys(totalByCategory).length.toString()
            },
            {
                icon: '📅',
                label: 'Período',
                value: selectedPeriod === 'month' ? 'Último mes' :
                    selectedPeriod === 'week' ? 'Última semana' :
                        selectedPeriod === 'quarter' ? 'Último trimestre' : 'Último año'
            }
        ];

        // Top transacciones
        const topTransactions = expenseTransactions
            .sort((a: ApiTransaction, b: ApiTransaction) => Number(b.amount) - Number(a.amount))
            .slice(0, 10)
            .map((tx: ApiTransaction): TopTransaction => ({
                id: tx.id,
                amount: Number(tx.amount),
                description: tx.description,
                category: tx.category?.name || 'Otros',
                date: tx.created_at
            }));

        return {
            totalByCategory,
            percentageByCategory,
            trends: [], // Se implementará con los gráficos
            insights,
            topTransactions
        };
    }, [transactions, categories, categoryStats, selectedPeriod]);

    const isLoading = transactionsLoading || categoriesLoading || statsLoading;

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
                <Loader />
            </div>
        );
    }

    if (!analytics) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center py-12 bg-white/70 backdrop-blur-md rounded-3xl shadow-xl">
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">
                            Sin datos para analizar
                        </h3>
                        <p className="text-gray-600">
                            Agrega algunas transacciones para ver el análisis detallado.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-700 text-white p-8 rounded-3xl shadow-xl">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                                📊 Análisis Detallado
                            </h1>
                            <p className="text-blue-100 text-lg">
                                Descubre patrones inteligentes en tus gastos por categoría
                            </p>
                        </div>
                        <div className="mt-6 lg:mt-0">
                            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                                <div className="text-3xl mb-2">🎯</div>
                                <div className="text-sm text-blue-100">Análisis Potenciado por IA</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filtros */}
                <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
                    <div className="flex flex-wrap gap-4 items-center">
                        <div className="flex items-center space-x-3">
                            <label className="text-sm font-semibold text-gray-700">Período:</label>
                            <select
                                value={selectedPeriod}
                                onChange={(e) => setSelectedPeriod(e.target.value)}
                                className="px-4 py-2 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300"
                            >
                                <option value="week">Última semana</option>
                                <option value="month">Último mes</option>
                                <option value="quarter">Último trimestre</option>
                                <option value="year">Último año</option>
                            </select>
                        </div>

                        <div className="flex items-center space-x-3">
                            <label className="text-sm font-semibold text-gray-700">Categoría:</label>
                            <select
                                value={selectedCategory || ''}
                                onChange={(e) => setSelectedCategory(e.target.value || null)}
                                className="px-4 py-2 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300"
                            >
                                <option value="">Todas las categorías</option>
                                {categories?.filter(cat => cat.type === 'expense').map(category => (
                                    <option key={category.id} value={category.id}>
                                        {category.icon} {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* AI Tips y Predicciones */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <AIFinancialTip
                        transactions={flatTransactions}
                        analytics={analytics}
                        period={selectedPeriod}
                    />
                    <AIFinancialPredictions
                        transactions={flatTransactions}
                        analytics={analytics}
                        period={selectedPeriod}
                    />
                </div>

                {/* Insights Grid */}
                <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white/20">
                    <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        💡 Insights Inteligentes
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {analytics.insights.map((insight, index) => (
                            <div
                                key={index}
                                className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-blue-100"
                            >
                                <div className="text-3xl mb-3 text-center">{insight.icon}</div>
                                <div className="text-sm text-gray-600 text-center mb-2">{insight.label}</div>
                                <div className="text-lg font-bold text-center text-gray-900">{insight.value}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Pie Chart */}
                    <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white/20">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            🥧 Distribución por Categoría
                        </h3>
                        <CategoryPieChart data={analytics.totalByCategory} />
                    </div>

                    {/* Trend Chart */}
                    <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white/20">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            📈 Tendencia Temporal
                        </h3>
                        <CategoryTrendChart
                            transactions={flatTransactions}
                            categories={categories}
                            period={selectedPeriod}
                        />
                    </div>
                </div>

                {/* Top Transactions Table */}
                <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white/20">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        🏆 Top 10 Transacciones
                    </h3>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Fecha</th>
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Descripción</th>
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Categoría</th>
                                    <th className="text-right py-3 px-4 font-semibold text-gray-700">Monto</th>
                                </tr>
                            </thead>
                            <tbody>
                                {analytics.topTransactions.map((transaction) => (
                                    <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                        <td className="py-3 px-4 text-sm text-gray-600">
                                            {new Date(transaction.date).toLocaleDateString('es-ES')}
                                        </td>
                                        <td className="py-3 px-4 text-sm font-medium text-gray-900">
                                            {transaction.description}
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-600">
                                            {transaction.category}
                                        </td>
                                        <td className="py-3 px-4 text-sm font-bold text-right text-red-600">
                                            -${Number(transaction.amount).toFixed(2)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
