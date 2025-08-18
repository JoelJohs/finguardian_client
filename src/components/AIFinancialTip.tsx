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

interface AITipProps {
    transactions?: Transaction[];
    analytics?: Analytics;
    period: string;
}

interface AITip {
    id: string;
    tip: string;
    category?: string;
    icon: string;
    priority: 'high' | 'medium' | 'low';
    generatedAt: string;
}

export default function AIFinancialTip({ transactions, analytics, period }: AITipProps) {
    const [currentTip, setCurrentTip] = useState<AITip | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [lastGenerated, setLastGenerated] = useState<string | null>(null);

    // Generar prompt inteligente basado en los datos del usuario
    const generatePrompt = useCallback(() => {
        if (!analytics || !transactions) return null;

        const totalExpenses = Object.values(analytics.totalByCategory).reduce((sum: number, amount: number) => sum + Number(amount), 0);
        const topCategory = Object.entries(analytics.totalByCategory)
            .sort(([, a], [, b]) => Number(b) - Number(a))[0];

        const expenseTransactions = transactions.filter(tx => tx.type === 'expense');
        const avgTransaction = expenseTransactions.length > 0 ? totalExpenses / expenseTransactions.length : 0;
        const transactionCount = expenseTransactions.length;

        return {
            totalExpenses,
            topCategory: topCategory ? { name: topCategory[0], amount: topCategory[1] } : null,
            avgTransaction,
            transactionCount,
            period,
            categoriesCount: Object.keys(analytics.totalByCategory).length
        };
    }, [analytics, transactions, period]);

    // Llamada a la API de IA usando Kimi K2
    const generateAITip = useCallback(async (): Promise<AITip | null> => {
        const promptData = generatePrompt();
        if (!promptData) return null;

        setIsLoading(true);

        try {
            // Configurar el prompt
            const prompt = `
Eres un asesor financiero experto. Basándote en estos datos de gastos de un usuario, genera UN consejo financiero práctico y específico:

DATOS DEL USUARIO:
- Período analizado: ${promptData.period}
- Gasto total: $${promptData.totalExpenses.toFixed(2)}
- Categoría con más gastos: ${promptData.topCategory?.name} ($${Number(promptData.topCategory?.amount || 0).toFixed(2)})
- Promedio por transacción: $${promptData.avgTransaction.toFixed(2)}
- Total de transacciones: ${promptData.transactionCount}
- Categorías activas: ${promptData.categoriesCount}

INSTRUCCIONES:
1. Genera UN consejo específico y accionable
2. Que sea personalizado basado en su patrón de gastos
3. Máximo 150 caracteres
4. Incluye un emoji relevante al inicio
5. Enfócate en la categoría donde más gasta o en patrones problemáticos
6. Sé motivacional pero realista

Responde SOLO con el consejo, sin explicaciones adicionales.
`;

            // Llamada a Groq API usando Kimi K2
            const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: 'moonshotai/kimi-k2-instruct',
                    messages: [
                        {
                            role: 'user',
                            content: prompt
                        }
                    ],
                    max_completion_tokens: 200,
                    temperature: 0.6,
                })
            });

            if (!response.ok) {
                throw new Error('Error al generar tip de IA');
            }

            const data = await response.json();
            const aiTip = data.choices[0]?.message?.content?.trim();

            if (aiTip) {
                const newTip: AITip = {
                    id: Date.now().toString(),
                    tip: aiTip,
                    category: promptData.topCategory?.name,
                    icon: '🤖',
                    priority: promptData.totalExpenses > 1000 ? 'high' : 'medium',
                    generatedAt: new Date().toISOString()
                };

                // Guardar en localStorage
                localStorage.setItem('lastAITip', JSON.stringify(newTip));
                localStorage.setItem('lastTipGenerated', new Date().toDateString());

                return newTip;
            }

            return null;
        } catch (error) {
            console.error('Error generando tip de IA:', error);

            // Fallback con tips predefinidos
            const fallbackTips = [
                "💰 Tu mayor gasto es en " + (promptData.topCategory?.name || "gastos varios") + ". Considera establecer un presupuesto mensual específico.",
                "📊 Con $" + promptData.avgTransaction.toFixed(0) + " promedio por transacción, intenta reducir un 10% revisando compras impulsivas.",
                "🎯 Has hecho " + promptData.transactionCount + " transacciones. Agrupa compras pequeñas para ahorrar tiempo y dinero.",
                "📈 Diversifica mejor tus gastos. Tienes " + promptData.categoriesCount + " categorías activas, considera optimizar las principales."
            ];

            const randomTip = fallbackTips[Math.floor(Math.random() * fallbackTips.length)];

            return {
                id: Date.now().toString(),
                tip: randomTip,
                category: promptData.topCategory?.name,
                icon: '💡',
                priority: 'medium',
                generatedAt: new Date().toISOString()
            };
        } finally {
            setIsLoading(false);
        }
    }, [generatePrompt]);

    // Verificar si necesita generar nuevo tip (cada medianoche)
    const shouldGenerateNewTip = useCallback(() => {
        const lastGenerated = localStorage.getItem('lastTipGenerated');
        const today = new Date().toDateString();

        return !lastGenerated || lastGenerated !== today;
    }, []);

    // Cargar tip existente o generar nuevo
    useEffect(() => {
        const loadTip = async () => {
            // Verificar si ya hay un tip del día
            if (shouldGenerateNewTip()) {
                const newTip = await generateAITip();
                if (newTip) {
                    setCurrentTip(newTip);
                    setLastGenerated(new Date().toDateString());
                }
            } else {
                // Cargar tip existente
                const savedTip = localStorage.getItem('lastAITip');
                if (savedTip) {
                    setCurrentTip(JSON.parse(savedTip));
                    setLastGenerated(localStorage.getItem('lastTipGenerated'));
                }
            }
        };

        if (analytics && transactions) {
            loadTip();
        }
    }, [analytics, transactions, generateAITip, shouldGenerateNewTip]);

    // Función para generar nuevo tip manualmente
    const generateNewTip = async () => {
        const newTip = await generateAITip();
        if (newTip) {
            setCurrentTip(newTip);
            setLastGenerated(new Date().toDateString());
        }
    };

    if (!currentTip && !isLoading) {
        return (
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white p-8 rounded-3xl shadow-xl">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                        🤖 Tip Financiero IA
                    </h3>
                </div>
                <div className="text-center py-8">
                    <div className="text-4xl mb-4">🎯</div>
                    <p className="text-blue-100 mb-4">
                        ¡Agrega algunas transacciones para recibir consejos personalizados!
                    </p>
                    <button
                        onClick={generateNewTip}
                        className="bg-white/20 hover:bg-white/30 px-6 py-3 rounded-xl font-semibold transition-all duration-300"
                    >
                        Generar Tip
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    🤖 Tip Financiero IA
                </h3>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm text-blue-100">Actualizado hoy</span>
                </div>
            </div>

            {isLoading ? (
                <div className="text-center py-8">
                    <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-blue-100">Generando consejo personalizado...</p>
                </div>
            ) : currentTip ? (
                <div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-6">
                        <div className="flex items-start gap-3">
                            <div className="text-3xl">{currentTip.icon}</div>
                            <div className="flex-1">
                                <p className="text-lg leading-relaxed">
                                    {currentTip.tip}
                                </p>
                                {currentTip.category && (
                                    <div className="mt-3 inline-block bg-white/20 px-3 py-1 rounded-full text-sm">
                                        Enfoque: {currentTip.category}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-blue-100">
                        <span>
                            Generado: {lastGenerated && new Date(lastGenerated).toLocaleDateString('es-ES')}
                        </span>
                        <button
                            onClick={generateNewTip}
                            disabled={isLoading}
                            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-all duration-300 disabled:opacity-50 flex items-center gap-2"
                        >
                            🔄 Nuevo Tip
                        </button>
                    </div>
                </div>
            ) : null}
        </div>
    );
}