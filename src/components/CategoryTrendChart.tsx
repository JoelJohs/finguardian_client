import { useMemo } from 'react';
import type { Transaction, Category } from '../types/transaction';

interface CategoryTrendChartProps {
    transactions?: Transaction[];
    categories?: Category[];
    period: string;
}

export default function CategoryTrendChart({ transactions, categories, period }: CategoryTrendChartProps) {
    const trendData = useMemo(() => {
        if (!transactions || !categories) return [];

        const now = new Date();
        const periodStart = new Date();

        // Calcular período
        switch (period) {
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

        // Filtrar transacciones del período
        const filteredTransactions = transactions.filter(tx =>
            tx.type === 'expense' && new Date(tx.created_at) >= periodStart
        );

        // Agrupar por semanas para simplificar la visualización
        const weeklyData: { [key: string]: number } = {};

        filteredTransactions.forEach(tx => {
            const date = new Date(tx.created_at);
            const weekStart = new Date(date);
            weekStart.setDate(date.getDate() - date.getDay()); // Inicio de semana (domingo)
            const weekKey = weekStart.toISOString().split('T')[0];

            weeklyData[weekKey] = (weeklyData[weekKey] || 0) + Number(tx.amount);
        });

        return Object.entries(weeklyData)
            .sort(([a], [b]) => a.localeCompare(b))
            .slice(-8); // Últimas 8 semanas
    }, [transactions, categories, period]);

    if (!trendData || trendData.length === 0) {
        return (
            <div className="flex items-center justify-center h-64 text-gray-500">
                <div className="text-center">
                    <div className="text-4xl mb-2">📈</div>
                    <p>No hay suficientes datos para mostrar tendencias</p>
                </div>
            </div>
        );
    }

    const maxAmount = Math.max(...trendData.map(([, amount]) => amount));
    const minAmount = Math.min(...trendData.map(([, amount]) => amount));
    const avgAmount = trendData.reduce((sum, [, amount]) => sum + amount, 0) / trendData.length;

    return (
        <div className="space-y-6">
            {/* Gráfico de barras simple */}
            <div className="space-y-3">
                {trendData.map(([week, amount]) => {
                    const percentage = maxAmount > 0 ? (amount / maxAmount) * 100 : 0;
                    const isAboveAvg = amount > avgAmount;

                    return (
                        <div key={week} className="space-y-2">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-gray-700">
                                    Semana {new Date(week).toLocaleDateString('es-ES', {
                                        month: 'short',
                                        day: 'numeric'
                                    })}
                                </span>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-bold text-gray-900">
                                        ${amount.toFixed(0)}
                                    </span>
                                    {isAboveAvg && (
                                        <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">
                                            Alto
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-4">
                                <div
                                    className={`h-4 rounded-full transition-all duration-1000 ${isAboveAvg
                                        ? 'bg-gradient-to-r from-red-500 to-orange-500'
                                        : 'bg-gradient-to-r from-green-500 to-blue-500'
                                        }`}
                                    style={{ width: `${Math.max(percentage, 5)}%` }}
                                ></div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Estadísticas de tendencia */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-blue-600">
                        ${maxAmount.toFixed(0)}
                    </div>
                    <div className="text-sm text-blue-700 font-medium">Pico máximo</div>
                </div>

                <div className="bg-green-50 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-green-600">
                        ${avgAmount.toFixed(0)}
                    </div>
                    <div className="text-sm text-green-700 font-medium">Promedio</div>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-gray-600">
                        ${minAmount.toFixed(0)}
                    </div>
                    <div className="text-sm text-gray-700 font-medium">Mínimo</div>
                </div>
            </div>

            {/* Insight de tendencia */}
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4">
                <div className="flex items-start gap-3">
                    <div className="text-2xl">📊</div>
                    <div>
                        <h4 className="font-semibold text-gray-900 mb-1">Análisis de Tendencia</h4>
                        <p className="text-sm text-gray-700">
                            {(() => {
                                const trend = trendData.length >= 2
                                    ? trendData[trendData.length - 1][1] - trendData[trendData.length - 2][1]
                                    : 0;

                                if (trend > 0) {
                                    return `📈 Tus gastos han aumentado $${trend.toFixed(0)} respecto a la semana anterior. Considera revisar tus gastos variables.`;
                                } else if (trend < 0) {
                                    return `📉 ¡Excelente! Has reducido tus gastos en $${Math.abs(trend).toFixed(0)} respecto a la semana anterior.`;
                                } else {
                                    return `➡️ Tus gastos se mantienen estables. Buen control del presupuesto.`;
                                }
                            })()}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
