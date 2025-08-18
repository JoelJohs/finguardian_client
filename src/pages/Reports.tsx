import { useState } from 'react';
import DateRangeSelector from '../components/DateRangeSelector';
import ExportReportsCard from '../components/ExportReportsCard';
import TrendsChartCard from '../components/TrendsChartCard';
import AIAnalysisCard from '../components/AIAnalysisCard';
import { useTestConnection, useReportsTest } from '../hooks/useReports';

export default function Reports() {
    // Configurar fechas por defecto (últimos 30 días)
    const today = new Date();
    const thirtyDaysAgo = new Date(today);
    thirtyDaysAgo.setDate(today.getDate() - 30);

    const [startDate, setStartDate] = useState(thirtyDaysAgo.toISOString().split('T')[0]);
    const [endDate, setEndDate] = useState(today.toISOString().split('T')[0]);

    // Hook de prueba para debug
    const { data: testData, refetch: testConnection, isLoading: testLoading } = useTestConnection();
    const { data: reportsTestData, refetch: testReports, isLoading: reportsTestLoading } = useReportsTest();

    const handleQuickSelect = (days: number) => {
        const end = new Date();
        const start = new Date(end);
        start.setDate(end.getDate() - days);

        setEndDate(end.toISOString().split('T')[0]);
        setStartDate(start.toISOString().split('T')[0]);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">📊 Centro de Reportes</h1>
                            <p className="text-gray-600">
                                Analiza tus patrones financieros, genera reportes detallados y obtén insights inteligentes
                                sobre tus hábitos de gasto e inversión.
                            </p>
                        </div>

                        {/* Botones de debug */}
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 space-y-2">
                            <div className="flex gap-2">
                                <button
                                    onClick={() => testConnection()}
                                    disabled={testLoading}
                                    className="px-3 py-1 bg-yellow-600 text-white rounded text-sm hover:bg-yellow-700 disabled:opacity-50"
                                >
                                    {testLoading ? '⏳' : '🧪'} Test Conexión
                                </button>
                                <button
                                    onClick={() => testReports()}
                                    disabled={reportsTestLoading}
                                    className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {reportsTestLoading ? '⏳' : '📊'} Test Reportes
                                </button>
                            </div>
                            {testData && (
                                <div className="text-xs text-green-600">
                                    ✅ Conexión: {testData.transactionCount} transacciones encontradas
                                </div>
                            )}
                            {reportsTestData && (
                                <div className="text-xs text-green-600">
                                    ✅ Reportes: {reportsTestData.transactionCount} transacciones, userId: {reportsTestData.userId}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Selector de rango de fechas */}
                <div className="mb-8">
                    <DateRangeSelector
                        startDate={startDate}
                        endDate={endDate}
                        onStartDateChange={setStartDate}
                        onEndDateChange={setEndDate}
                        onQuickSelect={handleQuickSelect}
                    />
                </div>

                {/* Grid de reportes */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* Gráfico de tendencias */}
                    <div className="lg:col-span-2">
                        <TrendsChartCard startDate={startDate} endDate={endDate} />
                    </div>

                    {/* Análisis con IA - Basado en datos del usuario */}
                    <div className="lg:col-span-2">
                        <AIAnalysisCard startDate={startDate} endDate={endDate} />
                    </div>

                    {/* Exportar reportes */}
                    <div className="lg:col-span-2">
                        <ExportReportsCard startDate={startDate} endDate={endDate} />
                    </div>
                </div>

                {/* Reportes adicionales */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {/* Reporte de categorías */}
                    <div className="bg-white rounded-lg shadow-sm border p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                            <div className="w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center">
                                <span className="text-blue-600 text-sm">📈</span>
                            </div>
                            Análisis por Categorías
                        </h3>
                        <p className="text-gray-600 text-sm mb-4">
                            Visualiza el desglose de gastos por categorías y identifica patrones de consumo.
                        </p>
                        <button
                            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                            onClick={() => {
                                // TODO: Implementar modal o navegación a reporte de categorías
                                alert('Funcionalidad en desarrollo');
                            }}
                        >
                            Ver Reporte
                        </button>
                        <div className="mt-3 text-xs text-gray-500">
                            🚧 Próximamente
                        </div>
                    </div>

                    {/* Reporte de comparación mensual */}
                    <div className="bg-white rounded-lg shadow-sm border p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                            <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center">
                                <span className="text-green-600 text-sm">📅</span>
                            </div>
                            Comparación Mensual
                        </h3>
                        <p className="text-gray-600 text-sm mb-4">
                            Compara tu rendimiento financiero mes a mes para identificar mejoras.
                        </p>
                        <button
                            className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                            onClick={() => {
                                // TODO: Implementar modal o navegación a reporte mensual
                                alert('Funcionalidad en desarrollo');
                            }}
                        >
                            Ver Reporte
                        </button>
                        <div className="mt-3 text-xs text-gray-500">
                            🚧 Próximamente
                        </div>
                    </div>

                    {/* Reporte de metas vs realidad */}
                    <div className="bg-white rounded-lg shadow-sm border p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                            <div className="w-6 h-6 bg-purple-100 rounded-lg flex items-center justify-center">
                                <span className="text-purple-600 text-sm">🎯</span>
                            </div>
                            Metas vs Realidad
                        </h3>
                        <p className="text-gray-600 text-sm mb-4">
                            Compara tus metas de ahorro y presupuesto con los resultados reales.
                        </p>
                        <button
                            className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
                            onClick={() => {
                                // TODO: Implementar modal o navegación a reporte de metas
                                alert('Funcionalidad en desarrollo');
                            }}
                        >
                            Ver Reporte
                        </button>
                        <div className="mt-3 text-xs text-gray-500">
                            🚧 Próximamente
                        </div>
                    </div>
                </div>

                {/* Tips y recomendaciones */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <span className="text-2xl">💡</span>
                        Tips para Mejores Reportes
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                            <span className="text-blue-600 mt-0.5">•</span>
                            <span>Mantén un registro constante de todas tus transacciones para obtener análisis más precisos.</span>
                        </div>
                        <div className="flex items-start gap-2">
                            <span className="text-blue-600 mt-0.5">•</span>
                            <span>Categoriza correctamente tus gastos para identificar mejor los patrones de consumo.</span>
                        </div>
                        <div className="flex items-start gap-2">
                            <span className="text-blue-600 mt-0.5">•</span>
                            <span>Revisa tus reportes semanalmente para ajustar tus hábitos financieros.</span>
                        </div>
                        <div className="flex items-start gap-2">
                            <span className="text-blue-600 mt-0.5">•</span>
                            <span>Utiliza el análisis con IA para obtener recomendaciones personalizadas.</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
