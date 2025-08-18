import { useQuery } from '@tanstack/react-query';
import api from '../api/client';

// Hook de prueba para verificar conectividad
export const useTestConnection = () => {
    return useQuery({
        queryKey: ['test-connection'],
        queryFn: async (): Promise<{ message: string; userId: number; transactionCount: number; timestamp: string }> => {
            console.log('🧪 Probando conexión al backend...');
            try {
                const response = await api.get('/api/reports/test');
                console.log('✅ Conexión exitosa:', response.data);
                return response.data as { message: string; userId: number; transactionCount: number; timestamp: string };
            } catch (error) {
                console.error('❌ Error de conexión:', error);
                throw error;
            }
        },
        enabled: false, // Solo ejecutar cuando se llame manualmente
    });
};

export interface TrendData {
    date: string;
    income: number;
    expense: number;
    balance: number;
}

export interface CategorySummary {
    category: string;
    amount: number;
    count: number;
    percentage: number;
}

export interface FinancialSummary {
    totalIncome: number;
    totalExpenses: number;
    netBalance: number;
    avgDailyExpense: number;
    avgDailyIncome: number;
    transactionCount: number;
}

export interface AIAnalysisData {
    summary: FinancialSummary;
    trends: TrendData[];
    categoryBreakdown: CategorySummary[];
    period: {
        start: string;
        end: string;
    };
}

// Hook de prueba para reportes
export const useReportsTest = () => {
    return useQuery({
        queryKey: ['reports-test'],
        queryFn: async (): Promise<{ message: string; userId: number; transactionCount: number }> => {
            console.log('🔍 Llamando endpoint de prueba de reportes...');
            try {
                const response = await api.get('/api/reports/test');
                console.log('✅ Respuesta de test de reportes:', response.data);
                return response.data as { message: string; userId: number; transactionCount: number };
            } catch (error) {
                console.error('❌ Error en test de reportes:', error);
                throw error;
            }
        },
    });
};

// Hook para obtener tendencias
export const useTrends = (startDate: string, endDate: string) => {
    return useQuery({
        queryKey: ['trends', startDate, endDate],
        queryFn: async (): Promise<TrendData[]> => {
            console.log('🔍 Solicitando tendencias:', { startDate, endDate });
            try {
                const response = await api.get('/api/reports/trend', {
                    params: { start: startDate, end: endDate }
                });
                console.log('✅ Respuesta de tendencias:', response.data);
                return response.data as TrendData[];
            } catch (error) {
                console.error('❌ Error en tendencias:', error);
                throw error;
            }
        },
        enabled: !!(startDate && endDate),
    });
};

// Hook para exportar CSV
export const useExportCSV = () => {
    const exportCSV = async (startDate: string, endDate: string) => {
        console.log('🔍 Exportando CSV:', { startDate, endDate });
        try {
            const response = await api.get('/api/export/csv', {
                params: { start: startDate, end: endDate },
                responseType: 'blob'
            });
            console.log('✅ CSV response:', response);

            // Crear blob y descargar
            const blob = new Blob([response.data as BlobPart], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `fin-guardian-${startDate}-${endDate}.csv`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
            console.log('✅ CSV descargado exitosamente');
        } catch (error) {
            console.error('❌ Error exportando CSV:', error);
            throw error;
        }
    };

    return { exportCSV };
};

// Hook para exportar PDF
export const useExportPDF = () => {
    const exportPDF = async (startDate: string, endDate: string) => {
        console.log('🔍 Exportando PDF:', { startDate, endDate });
        try {
            const response = await api.get('/api/export/pdf', {
                params: { start: startDate, end: endDate },
                responseType: 'blob'
            });
            console.log('✅ PDF response:', response);

            // Crear blob y descargar
            const blob = new Blob([response.data as BlobPart], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `fin-guardian-${startDate}-${endDate}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
            console.log('✅ PDF descargado exitosamente');
        } catch (error) {
            console.error('❌ Error exportando PDF:', error);
            throw error;
        }
    };

    return { exportPDF };
};

// Hook para generar análisis con IA (simulado)
export const useAIAnalysis = (startDate: string, endDate: string) => {
    return useQuery({
        queryKey: ['ai-analysis', startDate, endDate],
        queryFn: async (): Promise<string> => {
            // Obtener datos básicos para el análisis
            const [trendsResponse, summaryResponse] = await Promise.all([
                api.get('/api/reports/trend', {
                    params: { start: startDate, end: endDate }
                }),
                api.get('/api/dashboard/summary')
            ]);

            const trends: TrendData[] = trendsResponse.data as TrendData[];
            const summary = summaryResponse.data as FinancialSummary;

            // Generar análisis inteligente basado en los datos
            return generateAIAnalysis({
                summary,
                trends,
                categoryBreakdown: [], // Se podría agregar más tarde
                period: { start: startDate, end: endDate }
            });
        },
        enabled: !!(startDate && endDate),
    });
};

// Hook para generar consejo general de IA
export const useGeneralFinancialTips = () => {
    return useQuery({
        queryKey: ['general-financial-tips'],
        queryFn: async (): Promise<string> => {
            // Simular delay de IA
            await new Promise(resolve => setTimeout(resolve, 1000));
            return generateGeneralFinancialTip();
        },
        staleTime: 1000 * 60 * 60, // 1 hora
        gcTime: 1000 * 60 * 60 * 24, // 24 horas
    });
};

// Función para generar análisis con IA simulada
function generateAIAnalysis(data: AIAnalysisData): string {
    const { summary, trends, period } = data;

    // Calcular tendencias
    const totalDays = trends.length;
    const avgBalance = trends.reduce((sum, day) => sum + day.balance, 0) / totalDays;
    const isIncreasing = trends[trends.length - 1]?.balance > trends[0]?.balance;

    // Calcular gastos por semana
    const weeklyExpenses = [];
    for (let i = 0; i < trends.length; i += 7) {
        const week = trends.slice(i, i + 7);
        const weekTotal = week.reduce((sum, day) => sum + day.expense, 0);
        weeklyExpenses.push(weekTotal);
    }

    const avgWeeklyExpense = weeklyExpenses.reduce((sum, week) => sum + week, 0) / weeklyExpenses.length;

    // Análisis de patrones
    let analysis = `📊 **Análisis Financiero Inteligente**\n\n`;
    analysis += `**Período analizado:** ${new Date(period.start).toLocaleDateString()} - ${new Date(period.end).toLocaleDateString()}\n\n`;

    // Resumen general
    analysis += `🔍 **Resumen Ejecutivo:**\n`;
    analysis += `• Balance neto: $${summary.netBalance.toFixed(2)} ${summary.netBalance >= 0 ? '✅' : '❌'}\n`;
    analysis += `• Total de ingresos: $${summary.totalIncome.toFixed(2)}\n`;
    analysis += `• Total de gastos: $${summary.totalExpenses.toFixed(2)}\n`;
    analysis += `• Promedio diario de gastos: $${summary.avgDailyExpense.toFixed(2)}\n\n`;

    // Análisis de tendencias
    analysis += `📈 **Análisis de Tendencias:**\n`;
    if (isIncreasing) {
        analysis += `• Tu balance está en tendencia POSITIVA 📈. ¡Excelente trabajo!\n`;
        analysis += `• Has logrado un crecimiento sostenido en este período.\n`;
    } else {
        analysis += `• Tu balance muestra una tendencia DESCENDENTE 📉.\n`;
        analysis += `• Es importante revisar tus gastos y considerar aumentar ingresos.\n`;
    }
    analysis += `• Balance promedio diario: $${avgBalance.toFixed(2)}\n\n`;

    // Recomendaciones personalizadas
    analysis += `💡 **Recomendaciones Personalizadas:**\n`;

    if (summary.avgDailyExpense > summary.avgDailyIncome) {
        analysis += `• ⚠️ CRÍTICO: Gastas más de lo que ganas diariamente.\n`;
        analysis += `• Reduce gastos en al menos $${(summary.avgDailyExpense - summary.avgDailyIncome).toFixed(2)} por día.\n`;
    } else {
        analysis += `• ✅ Excelente: Mantienes un balance positivo entre ingresos y gastos.\n`;
    }

    if (avgWeeklyExpense > summary.totalIncome / 4) {
        analysis += `• Tus gastos semanales ($${avgWeeklyExpense.toFixed(2)}) son altos comparados con tus ingresos.\n`;
        analysis += `• Considera implementar un presupuesto semanal más estricto.\n`;
    }

    // Proyecciones
    const monthlyProjection = avgBalance * 30;
    analysis += `\n🔮 **Proyecciones:**\n`;
    analysis += `• Si mantienes este ritmo, en 30 días tu balance cambiaría en: $${monthlyProjection.toFixed(2)}\n`;

    if (monthlyProjection > 0) {
        analysis += `• En un año podrías ahorrar aproximadamente: $${(monthlyProjection * 12).toFixed(2)}\n`;
        analysis += `• 🎯 Considera crear metas de ahorro específicas.\n`;
    } else {
        analysis += `• ⚠️ A este ritmo, necesitas ajustar tus hábitos financieros urgentemente.\n`;
        analysis += `• 🎯 Prioriza reducir gastos innecesarios y buscar fuentes adicionales de ingreso.\n`;
    }

    // Consejos adicionales
    analysis += `\n🚀 **Plan de Acción Sugerido:**\n`;
    analysis += `1. Revisa tus gastos más frecuentes y categorízalos por importancia\n`;
    analysis += `2. Establece un presupuesto semanal basado en tus ingresos\n`;
    analysis += `3. Considera la regla 50/30/20: 50% necesidades, 30% deseos, 20% ahorros\n`;
    analysis += `4. Configura alertas cuando te acerques a tus límites de gasto\n`;
    analysis += `5. Revisa este análisis semanalmente para mantener el rumbo\n`;

    return analysis;
}

// Función para generar consejos financieros generales
function generateGeneralFinancialTip(): string {
    const tips = [
        {
            title: "💡 Regla del 50/30/20",
            content: `**Distribuye tu dinero inteligentemente:**\n\n• **50% Necesidades:** Gastos esenciales como comida, vivienda, transporte y servicios básicos\n• **30% Deseos:** Entretenimiento, comidas fuera, hobbies y compras no esenciales\n• **20% Ahorros:** Fondo de emergencia, inversiones y metas de ahorro\n\n💡 **Tip extra:** Si puedes vivir con menos del 50% en necesidades, destina la diferencia a ahorros.`
        },
        {
            title: "🏦 Construye tu Fondo de Emergencia",
            content: `**Meta: 3-6 meses de gastos esenciales**\n\n• Comienza ahorrando $20-50 semanales, no importa cuán pequeña sea la cantidad\n• Mantén este dinero en una cuenta de ahorros separada y de fácil acceso\n• Solo úsalo para verdaderas emergencias (pérdida de empleo, gastos médicos inesperados)\n\n🎯 **Progreso sugerido:**\n→ Primer mes: $200-300\n→ Después de 6 meses: $1,500-2,000\n→ Meta final: 3-6 meses de gastos`
        },
        {
            title: "📊 Automatiza tus Finanzas",
            content: `**Haz que tus finanzas trabajen en piloto automático:**\n\n• **Transferencias automáticas:** Programa ahorros automáticos el día que recibes tu salario\n• **Pagos automáticos:** Evita multas y mejora tu historial crediticio\n• **Inversiones programadas:** Invierte pequeñas cantidades de forma constante\n\n⚡ **Ventajas:** Reduces decisiones diarias, evitas gastos impulsivos y construyes riqueza sin pensarlo.`
        },
        {
            title: "🛒 Técnica del Carrito de 24 Horas",
            content: `**Controla los gastos impulsivos:**\n\n• Antes de cualquier compra no esencial, espera 24 horas\n• Para compras grandes (+$100), espera una semana\n• Pregúntate: "¿Realmente lo necesito?" y "¿Cómo afectará mi presupuesto?"\n\n📱 **Digital tip:** Usa listas de deseos en lugar de comprar inmediatamente. Muchas veces, el deseo se desvanece.`
        },
        {
            title: "💳 Domina el Crédito",
            content: `**Usa el crédito a tu favor, no en tu contra:**\n\n• **Nunca gastes más del 30%** de tu límite de crédito\n• **Paga el total** cada mes para evitar intereses\n• **Revisa tu reporte crediticio** al menos una vez al año\n\n🏆 **Meta:** Construir un historial crediticio sólido para obtener mejores tasas en préstamos futuros.`
        },
        {
            title: "🎯 Metas SMART para el Dinero",
            content: `**Convierte sueños en planes concretos:**\n\n• **Específica:** "Ahorrar $5,000" vs "Ahorrar más"\n• **Medible:** Cantidad exacta con fechas claras\n• **Alcanzable:** Realista según tus ingresos\n• **Relevante:** Importante para tu vida\n• **Temporal:** Con fecha límite definida\n\n📝 **Ejemplo:** "Ahorrar $2,400 en 12 meses depositando $200 mensuales para el fondo de emergencia"`
        }
    ];

    // Seleccionar un tip aleatorio
    const randomTip = tips[Math.floor(Math.random() * tips.length)];

    return `${randomTip.title}\n\n${randomTip.content}\n\n---\n\n💭 **Recuerda:** Los pequeños cambios consistentes generan grandes resultados. ¡Cada peso ahorrado es un paso hacia tu libertad financiera!`;
}
