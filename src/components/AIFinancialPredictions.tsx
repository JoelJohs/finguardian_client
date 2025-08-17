import { useState, useEffect, useCallback } from 'react';
import type { Transaction } from '../types/transaction';

interface Analytics {
    totalByCategory: { [key: string]: number };
    percentageByCategory: { [key: string]: number };
    insights: Array<{
        icon: string;
        label: string;
        value: string;
    }>;
}

interface AIPredictionsProps {
    transactions?: Transaction[];
    analytics?: Analytics;
    period: string;
}

interface AIPrediction {
    id: string;
    type: 'spending' | 'saving' | 'budget' | 'category';
    title: string;
    prediction: string;
    confidence: number; // 0-100
    timeframe: string;
    icon: string;
    color: string;
    generatedAt: string;
}

export default function AIFinancialPredictions({ transactions, analytics, period }: AIPredictionsProps) {
    const [predictions, setPredictions] = useState<AIPrediction[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [lastGenerated, setLastGenerated] = useState<string | null>(null);

    // Predicciones fallback calculadas matemáticamente
    const generateFallbackPredictions = useCallback((total: number, avgDaily: number): AIPrediction[] => {
        if (!analytics) return [];

        const monthlyProjection = avgDaily * 30;
        const topCategory = Object.entries(analytics.totalByCategory)
            .sort(([, a], [, b]) => Number(b) - Number(a))[0];

        return [
            {
                id: 'pred-1',
                type: 'spending',
                title: 'Proyección Mensual',
                prediction: `Basado en tu ritmo actual, gastarás aproximadamente $${monthlyProjection.toFixed(0)} este mes`,
                confidence: 78,
                timeframe: 'Este mes',
                icon: '📈',
                color: 'from-blue-500 to-cyan-500',
                generatedAt: new Date().toISOString()
            },
            {
                id: 'pred-2',
                type: 'category',
                title: 'Categoría de Riesgo',
                prediction: `${topCategory ? topCategory[0] : 'Tu categoría principal'} representa tu mayor gasto. Considera establecer límites más estrictos`,
                confidence: 85,
                timeframe: 'Próximas semanas',
                icon: '⚠️',
                color: 'from-orange-500 to-red-500',
                generatedAt: new Date().toISOString()
            },
            {
                id: 'pred-3',
                type: 'saving',
                title: 'Oportunidad de Ahorro',
                prediction: `Reduciendo un 15% tus gastos variables, podrías ahorrar $${(total * 0.15).toFixed(0)} ${period === 'month' ? 'mensualmente' : 'en este período'}`,
                confidence: 72,
                timeframe: 'Próximo mes',
                icon: '💰',
                color: 'from-green-500 to-emerald-500',
                generatedAt: new Date().toISOString()
            }
        ];
    }, [analytics, period]);

    // Generar predicciones basadas en datos
    const generatePredictions = useCallback(async (): Promise<AIPrediction[]> => {
        if (!analytics || !transactions) return [];

        setIsLoading(true);

        const expenseTransactions = transactions.filter(tx => tx.type === 'expense');
        const totalExpenses = Object.values(analytics.totalByCategory).reduce((sum: number, amount: number) => sum + Number(amount), 0);
        const avgDaily = totalExpenses / 30; // Aproximación para el mes

        try {
            // Prompt para predicciones
            const prompt = `
Eres un analista financiero experto en predicciones. Basándote en estos datos, genera 3 predicciones financieras específicas:

DATOS:
- Período: ${period}
- Gasto total: $${totalExpenses.toFixed(2)}
- Promedio diario: $${avgDaily.toFixed(2)}
- Transacciones: ${expenseTransactions.length}
- Categorías: ${Object.keys(analytics.totalByCategory).join(', ')}

GENERA 3 PREDICCIONES:
1. Una predicción de gasto mensual
2. Una predicción sobre la categoría más problemática
3. Una recomendación de ahorro

FORMATO (cada predicción en una línea):
TIPO|TÍTULO|PREDICCIÓN|CONFIANZA(0-100)|TIMEFRAME|EMOJI

Ejemplo:
spending|Gasto Mensual|Gastarás $1,200 este mes si continúas así|85|Este mes|📊
`;

            // Llamada a API de IA usando Kimi K2
            const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: 'moonshotai/kimi-k2-instruct',
                    messages: [{ role: 'user', content: prompt }],
                    max_completion_tokens: 300,
                    temperature: 0.7,
                })
            });

            if (response.ok) {
                const data = await response.json();
                const aiResponse = data.choices[0]?.message?.content?.trim();

                if (aiResponse) {
                    const lines = aiResponse.split('\n').filter((line: string) => line.includes('|'));
                    const newPredictions: AIPrediction[] = lines.map((line: string, index: number) => {
                        const parts = line.split('|');
                        if (parts.length >= 6) {
                            return {
                                id: `${Date.now()}-${index}`,
                                type: parts[0] as 'spending' | 'saving' | 'budget' | 'category',
                                title: parts[1],
                                prediction: parts[2],
                                confidence: parseInt(parts[3]) || 75,
                                timeframe: parts[4],
                                icon: parts[5] || '🔮',
                                color: getColorForType(parts[0] as 'spending' | 'saving' | 'budget' | 'category'),
                                generatedAt: new Date().toISOString()
                            };
                        }
                        return null;
                    }).filter(Boolean) as AIPrediction[];

                    return newPredictions;
                }
            }

            // Fallback con predicciones calculadas
            return generateFallbackPredictions(totalExpenses, avgDaily);

        } catch (error) {
            console.error('Error generando predicciones:', error);
            return generateFallbackPredictions(totalExpenses, avgDaily);
        } finally {
            setIsLoading(false);
        }
    }, [analytics, transactions, period, generateFallbackPredictions]);

    const getColorForType = (type: string): string => {
        const colors = {
            spending: 'from-blue-500 to-cyan-500',
            saving: 'from-green-500 to-emerald-500',
            budget: 'from-purple-500 to-pink-500',
            category: 'from-orange-500 to-red-500'
        };
        return colors[type as keyof typeof colors] || 'from-gray-500 to-gray-600';
    };

    // Verificar si necesita generar nuevas predicciones
    const shouldGenerateNewPredictions = () => {
        const lastGenerated = localStorage.getItem('lastPredictionsGenerated');
        const today = new Date().toDateString();
        return !lastGenerated || lastGenerated !== today;
    };

    useEffect(() => {
        const loadPredictions = async () => {
            if (shouldGenerateNewPredictions()) {
                const newPredictions = await generatePredictions();
                if (newPredictions.length > 0) {
                    setPredictions(newPredictions);
                    localStorage.setItem('lastPredictions', JSON.stringify(newPredictions));
                    localStorage.setItem('lastPredictionsGenerated', new Date().toDateString());
                    setLastGenerated(new Date().toDateString());
                }
            } else {
                const savedPredictions = localStorage.getItem('lastPredictions');
                if (savedPredictions) {
                    setPredictions(JSON.parse(savedPredictions));
                    setLastGenerated(localStorage.getItem('lastPredictionsGenerated'));
                }
            }
        };

        if (analytics && transactions) {
            loadPredictions();
        }
    }, [analytics, transactions, period, generatePredictions]);

    const generateNewPredictions = async () => {
        const newPredictions = await generatePredictions();
        if (newPredictions.length > 0) {
            setPredictions(newPredictions);
            localStorage.setItem('lastPredictions', JSON.stringify(newPredictions));
            localStorage.setItem('lastPredictionsGenerated', new Date().toDateString());
            setLastGenerated(new Date().toDateString());
        }
    };

    return (
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    🔮 Predicciones IA
                </h3>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm text-indigo-100">Análisis actualizado</span>
                </div>
            </div>

            {isLoading ? (
                <div className="text-center py-8">
                    <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-indigo-100">Analizando patrones y generando predicciones...</p>
                </div>
            ) : predictions.length > 0 ? (
                <div className="space-y-4">
                    {predictions.map((prediction) => (
                        <div
                            key={prediction.id}
                            className="bg-white/20 backdrop-blur-sm rounded-2xl p-5 hover:bg-white/30 transition-all duration-300"
                        >
                            <div className="flex items-start gap-3">
                                <div className="text-2xl">{prediction.icon}</div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <h4 className="font-semibold text-white">{prediction.title}</h4>
                                        <span className="text-xs bg-white/30 px-2 py-1 rounded-full">
                                            {prediction.confidence}% confianza
                                        </span>
                                    </div>
                                    <p className="text-sm text-indigo-100 leading-relaxed mb-2">
                                        {prediction.prediction}
                                    </p>
                                    <div className="text-xs text-indigo-200">
                                        Timeframe: {prediction.timeframe}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    <div className="flex items-center justify-between text-sm text-indigo-100 pt-4 border-t border-white/20">
                        <span>
                            Generado: {lastGenerated && new Date(lastGenerated).toLocaleDateString('es-ES')}
                        </span>
                        <button
                            onClick={generateNewPredictions}
                            disabled={isLoading}
                            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-all duration-300 disabled:opacity-50 flex items-center gap-2"
                        >
                            🔄 Actualizar
                        </button>
                    </div>
                </div>
            ) : (
                <div className="text-center py-8">
                    <div className="text-4xl mb-4">🎯</div>
                    <p className="text-indigo-100 mb-4">
                        Agrega más transacciones para generar predicciones precisas
                    </p>
                    <button
                        onClick={generateNewPredictions}
                        className="bg-white/20 hover:bg-white/30 px-6 py-3 rounded-xl font-semibold transition-all duration-300"
                    >
                        Generar Predicciones
                    </button>
                </div>
            )}
        </div>
    );
}
