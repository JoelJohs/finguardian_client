import { useState } from 'react';
import { useAIAnalysis } from '../hooks/useReports';

interface AIAnalysisCardProps {
    startDate: string;
    endDate: string;
}

export default function AIAnalysisCard({ startDate, endDate }: AIAnalysisCardProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const { data: analysis, isLoading, error } = useAIAnalysis(startDate, endDate);

    if (!startDate || !endDate) {
        return (
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg shadow-sm border border-purple-200 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center">
                        <span className="text-white text-sm">🤖</span>
                    </div>
                    Análisis con IA
                </h3>
                <div className="text-center py-8">
                    <div className="text-purple-400 mb-2 text-2xl">🔮</div>
                    <p className="text-gray-600">Selecciona un rango de fechas para generar análisis inteligente</p>
                </div>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg shadow-sm border border-purple-200 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center">
                        <span className="text-white text-sm">🤖</span>
                    </div>
                    Análisis con IA
                </h3>
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                        <span className="text-purple-700 font-medium">Analizando tus patrones financieros...</span>
                    </div>
                    <div className="space-y-2">
                        <div className="h-4 bg-purple-200 rounded animate-pulse"></div>
                        <div className="h-4 bg-purple-200 rounded animate-pulse w-3/4"></div>
                        <div className="h-4 bg-purple-200 rounded animate-pulse w-1/2"></div>
                    </div>
                </div>
            </div>
        );
    }

    if (error || !analysis) {
        return (
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg shadow-sm border border-purple-200 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center">
                        <span className="text-white text-sm">🤖</span>
                    </div>
                    Análisis con IA
                </h3>
                <div className="text-center py-8">
                    <div className="text-red-400 mb-2 text-2xl">⚠️</div>
                    <p className="text-gray-600">Error al generar el análisis. Intenta de nuevo.</p>
                </div>
            </div>
        );
    }

    // Procesar el análisis para mostrar de forma más visual
    const sections = analysis.split('\n\n').filter(section => section.trim());
    const preview = sections.slice(0, 2).join('\n\n');

    return (
        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg shadow-sm border border-purple-200 p-6">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center">
                        <span className="text-white text-sm">🤖</span>
                    </div>
                    Análisis con IA
                </h3>
                <span className="text-xs bg-purple-200 text-purple-800 px-2 py-1 rounded-full font-medium">
                    BETA
                </span>
            </div>

            <div className="prose prose-sm max-w-none">
                <div className="whitespace-pre-line text-gray-700 leading-relaxed">
                    {isExpanded ? analysis : preview}
                </div>

                {sections.length > 2 && (
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="mt-4 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 text-sm font-medium shadow-md hover:shadow-lg transform hover:scale-105"
                    >
                        {isExpanded ? '📝 Ver resumen' : '🔍 Ver análisis completo'}
                    </button>
                )}
            </div>

            {/* Badges de características */}
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-purple-200">
                <span className="text-xs bg-white text-purple-700 px-2 py-1 rounded-full border border-purple-200">
                    ✨ Análisis automático
                </span>
                <span className="text-xs bg-white text-purple-700 px-2 py-1 rounded-full border border-purple-200">
                    📊 Basado en tendencias
                </span>
                <span className="text-xs bg-white text-purple-700 px-2 py-1 rounded-full border border-purple-200">
                    🎯 Recomendaciones personalizadas
                </span>
                <span className="text-xs bg-white text-purple-700 px-2 py-1 rounded-full border border-purple-200">
                    🔮 Proyecciones futuras
                </span>
            </div>

            {/* Disclaimer */}
            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-xs text-amber-800">
                    💡 <strong>Nota:</strong> Este análisis se genera automáticamente basado en tus datos financieros.
                    Las recomendaciones son sugerencias generales y no constituyen asesoría financiera profesional.
                </p>
            </div>
        </div>
    );
}
