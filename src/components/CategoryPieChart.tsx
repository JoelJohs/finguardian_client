interface CategoryPieChartProps {
    data: { [key: string]: number };
}

export default function CategoryPieChart({ data }: CategoryPieChartProps) {
    const categories = Object.entries(data);
    const total = Object.values(data).reduce((sum, amount) => sum + amount, 0);

    if (categories.length === 0 || total === 0) {
        return (
            <div className="flex items-center justify-center h-64 text-gray-500">
                <div className="text-center">
                    <div className="text-4xl mb-2">📊</div>
                    <p>No hay datos para mostrar</p>
                </div>
            </div>
        );
    }

    // Colores para las categorías
    const colors = [
        'from-blue-500 to-blue-600',
        'from-green-500 to-green-600',
        'from-purple-500 to-purple-600',
        'from-orange-500 to-orange-600',
        'from-red-500 to-red-600',
        'from-yellow-500 to-yellow-600',
        'from-pink-500 to-pink-600',
        'from-indigo-500 to-indigo-600',
        'from-teal-500 to-teal-600',
        'from-gray-500 to-gray-600'
    ];

    return (
        <div className="space-y-6">
            {/* Gráfico de barras simple en lugar de pie chart por simplicidad */}
            <div className="space-y-3">
                {categories
                    .sort(([, a], [, b]) => b - a)
                    .slice(0, 8) // Top 8 categorías
                    .map(([category, amount], index) => {
                        const percentage = (amount / total) * 100;
                        return (
                            <div key={category} className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-medium text-gray-700 truncate">
                                        {category}
                                    </span>
                                    <div className="text-right">
                                        <div className="text-sm font-bold text-gray-900">
                                            ${amount.toFixed(0)}
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            {percentage.toFixed(1)}%
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-3">
                                    <div
                                        className={`bg-gradient-to-r ${colors[index % colors.length]} h-3 rounded-full transition-all duration-1000 shadow-sm`}
                                        style={{ width: `${percentage}%` }}
                                    ></div>
                                </div>
                            </div>
                        );
                    })}
            </div>

            {/* Resumen */}
            <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-600">Total gastado:</span>
                    <span className="text-lg font-bold text-gray-900">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-600">Categorías activas:</span>
                    <span className="text-sm font-semibold text-gray-700">{categories.length}</span>
                </div>
                {categories.length > 0 && (
                    <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-600">Promedio por categoría:</span>
                        <span className="text-sm font-semibold text-gray-700">
                            ${(total / categories.length).toFixed(2)}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}
