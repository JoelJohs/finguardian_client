import { useState, useRef } from 'react';
import api from '../api/client';

interface AIAnalysisResult {
    success: boolean;
    analysis: string;
    extractedData: {
        userName?: string;
        period?: string;
        financialSummary?: {
            totalIncomes?: number;
            totalExpenses?: number;
            balance?: number;
        };
        categoryBreakdown?: Record<string, number>;
    };
    metadata: {
        fileName: string;
        fileSize: number;
        processedAt: string;
        userId: number;
    };
}

export default function PDFAnalysisCard() {
    const [isUploading, setIsUploading] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<AIAnalysisResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileUpload = async (file: File) => {
        if (!file) return;

        // Validar que sea un PDF
        if (file.type !== 'application/pdf') {
            setError('Solo se permiten archivos PDF');
            return;
        }

        // Validar tamaño (máximo 10MB)
        if (file.size > 10 * 1024 * 1024) {
            setError('El archivo es demasiado grande. Máximo 10MB.');
            return;
        }

        setIsUploading(true);
        setError(null);
        setAnalysisResult(null);

        try {
            const formData = new FormData();
            formData.append('pdf', file);

            const response = await api.post('/api/reports/ai-analysis', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            const result = response.data as AIAnalysisResult;
            setAnalysisResult(result);
        } catch (err) {
            console.error('Error al analizar PDF:', err);
            if (err && typeof err === 'object' && 'response' in err) {
                const axiosError = err as { response?: { data?: { error?: string } } };
                const errorMessage = axiosError.response?.data?.error || 'Error al procesar el archivo';
                setError(errorMessage);
            } else {
                setError('Error desconocido');
            }
        } finally {
            setIsUploading(false);
        }
    };

    const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            handleFileUpload(file);
        }
    };

    const triggerFileSelect = () => {
        fileInputRef.current?.click();
    };

    const formatFileSize = (bytes: number): string => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };



    return (
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg shadow-sm border border-emerald-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <div className="w-6 h-6 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm">🤖</span>
                </div>
                Análisis Inteligente de PDF
                <span className="text-xs bg-emerald-200 text-emerald-800 px-2 py-1 rounded-full font-medium ml-auto">
                    NUEVO
                </span>
            </h3>

            <p className="text-gray-600 text-sm mb-6">
                Sube tu reporte PDF de FinGuardian y obtén un análisis detallado con consejos personalizados
                generados por inteligencia artificial.
            </p>

            {/* Área de carga */}
            <div className="mb-6">
                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={handleFileSelect}
                    className="hidden"
                />

                <div
                    onClick={!isUploading ? triggerFileSelect : undefined}
                    className={`
                        border-2 border-dashed rounded-lg p-8 text-center transition-colors
                        ${isUploading
                            ? 'border-gray-300 bg-gray-50 cursor-not-allowed'
                            : 'border-emerald-300 hover:border-emerald-400 hover:bg-emerald-50 cursor-pointer'
                        }
                    `}
                >
                    {isUploading ? (
                        <div className="flex flex-col items-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mb-2"></div>
                            <p className="text-gray-600 font-medium">Procesando PDF...</p>
                            <p className="text-gray-500 text-xs mt-1">Esto puede tomar unos segundos</p>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-3">
                                <span className="text-emerald-600 text-xl">📄</span>
                            </div>
                            <p className="text-gray-700 font-medium mb-1">
                                Haz clic para seleccionar tu reporte PDF
                            </p>
                            <p className="text-gray-500 text-xs">
                                Solo archivos PDF de FinGuardian, máximo 10MB
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Error */}
            {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center gap-2">
                        <span className="text-red-600">⚠️</span>
                        <p className="text-red-700 text-sm font-medium">Error</p>
                    </div>
                    <p className="text-red-600 text-sm mt-1">{error}</p>
                </div>
            )}

            {/* Resultado del análisis */}
            {analysisResult && (
                <div className="space-y-6">
                    {/* Metadatos del archivo */}
                    <div className="bg-white rounded-lg p-4 border border-emerald-200">
                        <h4 className="font-medium text-gray-800 mb-2 flex items-center gap-2">
                            <span className="text-emerald-600">📋</span>
                            Información del Archivo
                        </h4>
                        <div className="text-sm text-gray-600 space-y-1">
                            <p><span className="font-medium">Archivo:</span> {analysisResult.metadata.fileName}</p>
                            <p><span className="font-medium">Tamaño:</span> {formatFileSize(analysisResult.metadata.fileSize)}</p>
                            <p><span className="font-medium">Procesado:</span> {new Date(analysisResult.metadata.processedAt).toLocaleString()}</p>
                        </div>
                    </div>

                    {/* Datos extraídos */}
                    {analysisResult.extractedData && (
                        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                            <h4 className="font-medium text-gray-800 mb-2 flex items-center gap-2">
                                <span className="text-blue-600">📊</span>
                                Datos Identificados
                            </h4>
                            <div className="text-sm text-gray-600 space-y-1">
                                {analysisResult.extractedData.userName && (
                                    <p><span className="font-medium">Usuario:</span> {analysisResult.extractedData.userName}</p>
                                )}
                                {analysisResult.extractedData.period && (
                                    <p><span className="font-medium">Período:</span> {analysisResult.extractedData.period}</p>
                                )}
                                {analysisResult.extractedData.financialSummary && (
                                    <div className="mt-2">
                                        <p className="font-medium mb-1">Resumen Financiero:</p>
                                        <div className="ml-4 space-y-0.5">
                                            {analysisResult.extractedData.financialSummary.totalIncomes !== undefined && (
                                                <p>• Ingresos: ${analysisResult.extractedData.financialSummary.totalIncomes.toFixed(2)}</p>
                                            )}
                                            {analysisResult.extractedData.financialSummary.totalExpenses !== undefined && (
                                                <p>• Gastos: ${analysisResult.extractedData.financialSummary.totalExpenses.toFixed(2)}</p>
                                            )}
                                            {analysisResult.extractedData.financialSummary.balance !== undefined && (
                                                <p>• Balance: ${analysisResult.extractedData.financialSummary.balance.toFixed(2)}</p>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Análisis de IA */}
                    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-6 border border-indigo-200">
                        <h4 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
                            <span className="text-xl">🧠</span>
                            Análisis Inteligente
                        </h4>
                        <div className="prose prose-sm max-w-none">
                            <div className="whitespace-pre-line text-gray-700 leading-relaxed">
                                {analysisResult.analysis}
                            </div>
                        </div>
                    </div>

                    {/* Botón para nuevo análisis */}
                    <div className="pt-4 border-t border-emerald-200">
                        <button
                            onClick={() => {
                                setAnalysisResult(null);
                                setError(null);
                                if (fileInputRef.current) {
                                    fileInputRef.current.value = '';
                                }
                            }}
                            className="w-full px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all duration-200 text-sm font-medium shadow-md hover:shadow-lg"
                        >
                            Analizar Otro Reporte
                        </button>
                    </div>
                </div>
            )}

            {/* Instrucciones */}
            {!analysisResult && !isUploading && (
                <div className="mt-6 p-4 bg-emerald-100 border border-emerald-300 rounded-lg">
                    <h5 className="font-medium text-emerald-800 mb-2 flex items-center gap-2">
                        <span>💡</span>
                        Cómo usar esta función
                    </h5>
                    <ul className="text-sm text-emerald-700 space-y-1">
                        <li>• Genera un reporte PDF desde la sección "Exportar Reportes"</li>
                        <li>• Sube el archivo PDF aquí para obtener análisis inteligente</li>
                        <li>• Recibe consejos personalizados y estrategias financieras</li>
                        <li>• Obtén proyecciones y recomendaciones basadas en tus datos</li>
                    </ul>
                </div>
            )}
        </div>
    );
}
