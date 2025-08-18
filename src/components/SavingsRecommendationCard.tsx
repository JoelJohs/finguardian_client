import { useSavingsRecommendation } from '../hooks/useSavingsGoals';
import type { SavingsGoal } from '../hooks/useSavingsGoals';

interface SavingsRecommendationCardProps {
    goal: SavingsGoal;
}

export default function SavingsRecommendationCard({ goal }: SavingsRecommendationCardProps) {
    const { data: recommendation, isLoading, error } = useSavingsRecommendation(goal.id);

    if (isLoading) {
        return (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200 animate-pulse">
                <div className="h-4 bg-blue-200 rounded w-3/4 mb-2"></div>
                <div className="h-6 bg-blue-200 rounded w-1/2"></div>
            </div>
        );
    }

    if (error || !recommendation) {
        return null;
    }

    // Si ya está completada o no hay nada que ahorrar
    if (recommendation.remaining <= 0) {
        return (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                <div className="flex items-center space-x-2">
                    <span className="text-2xl">🎉</span>
                    <div>
                        <p className="text-sm font-medium text-green-800">¡Meta completada!</p>
                        <p className="text-xs text-green-600">Has alcanzado tu objetivo</p>
                    </div>
                </div>
            </div>
        );
    }

    // Si ya pasó la fecha límite
    if (recommendation.periodsLeft <= 0) {
        return (
            <div className="bg-gradient-to-r from-red-50 to-rose-50 rounded-xl p-4 border border-red-200">
                <div className="flex items-center space-x-2">
                    <span className="text-2xl">⚠️</span>
                    <div>
                        <p className="text-sm font-medium text-red-800">Fecha límite alcanzada</p>
                        <p className="text-xs text-red-600">
                            Faltan ${Number(recommendation.remaining).toFixed(2)} para completar
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    const getFrequencyIcon = (frequency: string) => {
        switch (frequency) {
            case 'daily': return '📅';
            case 'weekly': return '📆';
            case 'biweekly': return '🗓️';
            case 'monthly': return '📊';
            default: return '💰';
        }
    };

    const getFrequencyColor = (frequency: string) => {
        switch (frequency) {
            case 'daily': return 'from-orange-50 to-amber-50 border-orange-200';
            case 'weekly': return 'from-blue-50 to-cyan-50 border-blue-200';
            case 'biweekly': return 'from-purple-50 to-violet-50 border-purple-200';
            case 'monthly': return 'from-green-50 to-teal-50 border-green-200';
            default: return 'from-gray-50 to-slate-50 border-gray-200';
        }
    };

    const getFrequencyTextColor = (frequency: string) => {
        switch (frequency) {
            case 'daily': return 'text-orange-800';
            case 'weekly': return 'text-blue-800';
            case 'biweekly': return 'text-purple-800';
            case 'monthly': return 'text-green-800';
            default: return 'text-gray-800';
        }
    };

    const getFrequencySubTextColor = (frequency: string) => {
        switch (frequency) {
            case 'daily': return 'text-orange-600';
            case 'weekly': return 'text-blue-600';
            case 'biweekly': return 'text-purple-600';
            case 'monthly': return 'text-green-600';
            default: return 'text-gray-600';
        }
    };

    return (
        <div className={`bg-gradient-to-r ${getFrequencyColor(recommendation.frequency)} rounded-xl p-4 border transition-all duration-300 hover:shadow-md`}>
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <span className="text-2xl">{getFrequencyIcon(recommendation.frequency)}</span>
                    <div>
                        <p className={`text-sm font-medium ${getFrequencyTextColor(recommendation.frequency)}`}>
                            Recomendación de ahorro
                        </p>
                        <p className={`text-lg font-bold ${getFrequencyTextColor(recommendation.frequency)}`}>
                            ${Number(recommendation.recommendedAmount).toFixed(2)} / {recommendation.frequencyLabel}
                        </p>
                        <p className={`text-xs ${getFrequencySubTextColor(recommendation.frequency)}`}>
                            {recommendation.periodsLeft} {recommendation.frequencyLabel}s restantes
                        </p>
                    </div>
                </div>

                <div className="text-right">
                    <p className={`text-xs ${getFrequencySubTextColor(recommendation.frequency)} mb-1`}>
                        Faltan
                    </p>
                    <p className={`text-sm font-semibold ${getFrequencyTextColor(recommendation.frequency)}`}>
                        ${Number(recommendation.remaining).toFixed(2)}
                    </p>
                    <p className={`text-xs ${getFrequencySubTextColor(recommendation.frequency)}`}>
                        {recommendation.totalDaysLeft} días
                    </p>
                </div>
            </div>
        </div>
    );
}
