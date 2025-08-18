import { useTrends } from '../hooks/useReports';

interface TrendsChartCardProps {
    startDate: string;
    endDate: string;
}

export default function TrendsChartCard({ startDate, endDate }: TrendsChartCardProps) {
    const { data: trends, isLoading, error } = useTrends(startDate, endDate);

    if (isLoading) {
        return (
            <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="animate-pulse">
                    <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
                    <div className="h-64 bg-gray-200 rounded"></div>
                </div>
            </div>
        );
    }

    if (error || !trends || trends.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Tendencias Financieras</h3>
                <div className="text-center py-8">
                    <div className="text-gray-400 mb-2">📊</div>
                    <p className="text-gray-600">No hay datos disponibles para el período seleccionado</p>
                </div>
            </div>
        );
    }

    // Encontrar los valores máximos para escalar el gráfico
    const maxIncome = Math.max(...trends.map(t => t.income));
    const maxExpense = Math.max(...trends.map(t => Math.abs(t.expense)));
    const maxValue = Math.max(maxIncome, maxExpense);

    // Calcular estadísticas básicas
    const totalIncome = trends.reduce((sum, t) => sum + t.income, 0);
    const totalExpenses = trends.reduce((sum, t) => sum + Math.abs(t.expense), 0);
    const finalBalance = trends[trends.length - 1]?.balance || 0;

    return (
        <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Tendencias Financieras</h3>

            {/* Estadísticas resumen */}
            <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-green-50 rounded-lg p-3 text-center">
                    <p className="text-sm text-green-600 font-medium">Total Ingresos</p>
                    <p className="text-xl font-bold text-green-700">${totalIncome.toFixed(2)}</p>
                </div>
                <div className="bg-red-50 rounded-lg p-3 text-center">
                    <p className="text-sm text-red-600 font-medium">Total Gastos</p>
                    <p className="text-xl font-bold text-red-700">${totalExpenses.toFixed(2)}</p>
                </div>
                <div className={`rounded-lg p-3 text-center ${finalBalance >= 0 ? 'bg-blue-50' : 'bg-orange-50'}`}>
                    <p className={`text-sm font-medium ${finalBalance >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
                        Balance Final
                    </p>
                    <p className={`text-xl font-bold ${finalBalance >= 0 ? 'text-blue-700' : 'text-orange-700'}`}>
                        ${finalBalance.toFixed(2)}
                    </p>
                </div>
            </div>

            {/* Gráfico simple */}
            <div className="space-y-3">
                <div className="flex justify-between items-center">
                    <h4 className="font-medium text-gray-700">Flujo diario</h4>
                    <div className="flex gap-4 text-sm">
                        <div className="flex items-center gap-1">
                            <div className="w-3 h-3 bg-green-500 rounded"></div>
                            <span>Ingresos</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <div className="w-3 h-3 bg-red-500 rounded"></div>
                            <span>Gastos</span>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <div className="min-w-full h-40 flex items-end gap-1 px-2" style={{ minWidth: `${trends.length * 20}px` }}>
                        {trends.map((trend, index) => {
                            const incomeHeight = maxValue > 0 ? (trend.income / maxValue) * 120 : 0;
                            const expenseHeight = maxValue > 0 ? (Math.abs(trend.expense) / maxValue) * 120 : 0;

                            return (
                                <div key={index} className="flex flex-col items-center gap-1 flex-1 min-w-[16px]">
                                    <div className="flex flex-col items-center justify-end h-32 gap-0.5">
                                        {/* Barra de ingresos */}
                                        <div
                                            className="w-full bg-green-500 rounded-t"
                                            style={{ height: `${incomeHeight}px` }}
                                            title={`Ingresos: $${trend.income.toFixed(2)}`}
                                        ></div>
                                        {/* Línea divisoria */}
                                        <div className="w-full h-0.5 bg-gray-300"></div>
                                        {/* Barra de gastos (hacia abajo) */}
                                        <div
                                            className="w-full bg-red-500 rounded-b"
                                            style={{ height: `${expenseHeight}px` }}
                                            title={`Gastos: $${Math.abs(trend.expense).toFixed(2)}`}
                                        ></div>
                                    </div>
                                    {/* Etiqueta de fecha (solo algunas para evitar saturación) */}
                                    {(index % Math.ceil(trends.length / 5) === 0 || index === trends.length - 1) && (
                                        <span className="text-xs text-gray-500 transform -rotate-45 origin-top-left mt-2">
                                            {new Date(trend.date).toLocaleDateString('es-ES', {
                                                month: 'short',
                                                day: 'numeric'
                                            })}
                                        </span>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Tendencia general */}
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Tendencia general:</span>
                    <span className={`text-sm font-bold ${finalBalance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {finalBalance >= 0 ? '📈 Positiva' : '📉 Negativa'}
                    </span>
                </div>
                <p className="text-xs text-gray-600 mt-1">
                    Promedio diario: ${(totalIncome - totalExpenses) / trends.length > 0 ? '+' : ''}
                    {((totalIncome - totalExpenses) / trends.length).toFixed(2)}
                </p>
            </div>
        </div>
    );
}
