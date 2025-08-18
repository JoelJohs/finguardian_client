import { useEffect, useState } from 'react';

interface ProgressCircleProps {
    current: number;
    target: number;
    size?: number;
    strokeWidth?: number;
    className?: string;
    animated?: boolean;
}

export function ProgressCircle({
    current,
    target,
    size = 120,
    strokeWidth = 8,
    className = "",
    animated = true
}: ProgressCircleProps) {
    const [animatedPercentage, setAnimatedPercentage] = useState(0);

    // Convertir a números para asegurar las operaciones matemáticas
    const currentNum = Number(current);
    const targetNum = Number(target);
    const actualPercentage = targetNum > 0 ? Math.min((currentNum / targetNum) * 100, 100) : 0;

    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (animatedPercentage / 100) * circumference;

    // Animación suave del progreso
    useEffect(() => {
        if (!animated) {
            setAnimatedPercentage(actualPercentage);
            return;
        }

        const timer = setTimeout(() => {
            setAnimatedPercentage(actualPercentage);
        }, 100);

        return () => clearTimeout(timer);
    }, [actualPercentage, animated]);

    // Determinar color y efectos basado en el progreso
    const getColorAndEffects = () => {
        if (animatedPercentage >= 100) {
            return {
                color: '#10B981', // green-500
                glowColor: '#10B981',
                shadowColor: 'rgba(16, 185, 129, 0.3)',
                pulseClass: 'animate-pulse'
            };
        }
        if (animatedPercentage >= 75) {
            return {
                color: '#3B82F6', // blue-500
                glowColor: '#3B82F6',
                shadowColor: 'rgba(59, 130, 246, 0.2)',
                pulseClass: ''
            };
        }
        if (animatedPercentage >= 50) {
            return {
                color: '#F59E0B', // amber-500
                glowColor: '#F59E0B',
                shadowColor: 'rgba(245, 158, 11, 0.2)',
                pulseClass: ''
            };
        }
        if (animatedPercentage >= 25) {
            return {
                color: '#EF4444', // red-500
                glowColor: '#EF4444',
                shadowColor: 'rgba(239, 68, 68, 0.2)',
                pulseClass: ''
            };
        }
        return {
            color: '#6B7280', // gray-500
            glowColor: '#6B7280',
            shadowColor: 'rgba(107, 114, 128, 0.1)',
            pulseClass: ''
        };
    };

    const { color, glowColor, shadowColor, pulseClass } = getColorAndEffects();

    return (
        <div className={`relative ${className}`}>
            <svg
                width={size}
                height={size}
                className={`transform -rotate-90 ${pulseClass}`}
                style={{
                    filter: `drop-shadow(0 0 8px ${shadowColor})`
                }}
            >
                {/* Círculo de fondo */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="#E5E7EB"
                    strokeWidth={strokeWidth}
                    fill="none"
                    className="opacity-20"
                />

                {/* Círculo de progreso */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke={color}
                    strokeWidth={strokeWidth}
                    fill="none"
                    strokeDasharray={strokeDasharray}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                    style={{
                        filter: `drop-shadow(0 0 4px ${glowColor}40)`
                    }}
                />

                {/* Efecto de brillo en el final del progreso */}
                {animatedPercentage > 0 && (
                    <circle
                        cx={size / 2 + radius * Math.cos((animatedPercentage / 100) * 2 * Math.PI - Math.PI / 2)}
                        cy={size / 2 + radius * Math.sin((animatedPercentage / 100) * 2 * Math.PI - Math.PI / 2)}
                        r={strokeWidth / 2}
                        fill={glowColor}
                        className="animate-pulse"
                        style={{
                            filter: `drop-shadow(0 0 6px ${glowColor})`
                        }}
                    />
                )}
            </svg>

            {/* Texto central */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span
                    className="text-2xl font-bold transition-all duration-500"
                    style={{ color }}
                >
                    {Math.round(animatedPercentage)}%
                </span>
                <span className="text-xs text-gray-500 mt-1 text-center px-2">
                    ${currentNum.toFixed(2)} / ${targetNum.toFixed(2)}
                </span>
            </div>

            {/* Indicador de meta cumplida */}
            {animatedPercentage >= 100 && (
                <div className="absolute -top-2 -right-2">
                    <div
                        className="w-6 h-6 rounded-full flex items-center justify-center animate-bounce"
                        style={{ backgroundColor: color }}
                    >
                        <span className="text-white text-xs">✓</span>
                    </div>
                </div>
            )}
        </div>
    );
}
