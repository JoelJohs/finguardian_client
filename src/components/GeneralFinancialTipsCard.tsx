import { useState } from 'react';
import { useGeneralFinancialTips } from '../hooks/useReports';

export default function GeneralFinancialTipsCard() {
    const [isExpanded, setIsExpanded] = useState(false);
    const { data: tips, isLoading, error, refetch } = useGeneralFinancialTips();

    if (isLoading) {
        return (
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg shadow-sm border border-green-200 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                        <span className="text-white text-sm">💡</span>
                    </div>
                    Consejo Financiero General
                </h3>
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="w-6 h-6 border-2 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                        <span className="text-green-700 font-medium">Generando consejo personalizado...</span>
                    </div>
                    <div className="space-y-2">
                        <div className="h-4 bg-green-200 rounded animate-pulse"></div>
                        <div className="h-4 bg-green-200 rounded animate-pulse w-3/4"></div>
                        <div className="h-4 bg-green-200 rounded animate-pulse w-1/2"></div>
                    </div>
                </div>
            </div>
        );
    }

    if (error || !tips) {
        return (
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg shadow-sm border border-green-200 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                        <span className="text-white text-sm">💡</span>
                    </div>
                    Consejo Financiero General
                </h3>
                <div className="text-center py-8">
                    <div className="text-red-400 mb-2 text-2xl">⚠️</div>
                    <p className="text-gray-600 mb-4">Error al generar el consejo. Intenta de nuevo.</p>
                    <button
                        onClick={() => refetch()}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                    >
                        🔄 Generar nuevo consejo
                    </button>
                </div>
            </div>
        );
    }

    // Procesar el consejo para mostrar de forma más visual
    const sections = tips.split('\n\n').filter(section => section.trim());
    const preview = sections.slice(0, 2).join('\n\n');

    return (
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg shadow-sm border border-green-200 p-6">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                        <span className="text-white text-sm">💡</span>
                    </div>
                    Consejo Financiero General
                </h3>
                <button
                    onClick={() => refetch()}
                    className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded-full font-medium hover:bg-green-300 transition-colors flex items-center gap-1"
                    title="Generar nuevo consejo"
                >
                    🔄 Nuevo
                </button>
            </div>

            <div className="prose prose-sm max-w-none">
                <div className="whitespace-pre-line text-gray-700 leading-relaxed">
                    {isExpanded ? tips : preview}
                </div>

                {sections.length > 2 && (
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="mt-4 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-200 text-sm font-medium shadow-md hover:shadow-lg transform hover:scale-105"
                    >
                        {isExpanded ? '📝 Ver resumen' : '🔍 Leer completo'}
                    </button>
                )}
            </div>

            {/* Badges de características */}
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-green-200">
                <span className="text-xs bg-white text-green-700 px-2 py-1 rounded-full border border-green-200">
                    💡 Consejo educativo
                </span>
                <span className="text-xs bg-white text-green-700 px-2 py-1 rounded-full border border-green-200">
                    📚 Finanzas personales
                </span>
                <span className="text-xs bg-white text-green-700 px-2 py-1 rounded-full border border-green-200">
                    🎯 Aplicable hoy
                </span>
                <span className="text-xs bg-white text-green-700 px-2 py-1 rounded-full border border-green-200">
                    ⭐ Recomendado por expertos
                </span>
            </div>

            {/* Disclaimer */}
            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-xs text-amber-800">
                    📖 <strong>Tip educativo:</strong> Este consejo está basado en mejores prácticas de finanzas personales.
                    Adapta las recomendaciones a tu situación particular y considera consultar un asesor financiero para decisiones importantes.
                </p>
            </div>
        </div>
    );
}
