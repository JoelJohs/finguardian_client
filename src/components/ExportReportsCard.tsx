import { useState } from 'react';
import { useExportCSV, useExportPDF } from '../hooks/useReports';

interface ExportReportsCardProps {
    startDate: string;
    endDate: string;
}

export default function ExportReportsCard({ startDate, endDate }: ExportReportsCardProps) {
    const [isExporting, setIsExporting] = useState<'csv' | 'pdf' | null>(null);
    const { exportCSV } = useExportCSV();
    const { exportPDF } = useExportPDF();

    const handleExportCSV = async () => {
        if (!startDate || !endDate) return;

        setIsExporting('csv');
        try {
            await exportCSV(startDate, endDate);
        } catch (error) {
            console.error('Error exporting CSV:', error);
        } finally {
            setIsExporting(null);
        }
    };

    const handleExportPDF = async () => {
        if (!startDate || !endDate) return;

        setIsExporting('pdf');
        try {
            await exportPDF(startDate, endDate);
        } catch (error) {
            console.error('Error exporting PDF:', error);
        } finally {
            setIsExporting(null);
        }
    };

    const isDisabled = !startDate || !endDate;

    return (
        <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Exportar Reportes</h3>
            <p className="text-gray-600 mb-6">
                Descarga tus datos financieros en diferentes formatos para análisis externos.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Exportar CSV */}
                <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-green-600">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                <polyline points="14,2 14,8 20,8" />
                                <line x1="16" y1="13" x2="8" y2="13" />
                                <line x1="16" y1="17" x2="8" y2="17" />
                                <polyline points="10,9 9,9 8,9" />
                            </svg>
                        </div>
                        <div>
                            <h4 className="font-medium text-gray-800">Exportar CSV</h4>
                            <p className="text-sm text-gray-600">Para hojas de cálculo</p>
                        </div>
                    </div>

                    <button
                        onClick={handleExportCSV}
                        disabled={isDisabled || isExporting === 'csv'}
                        className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                    >
                        {isExporting === 'csv' ? (
                            <div className="flex items-center justify-center gap-2">
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                Generando...
                            </div>
                        ) : (
                            'Descargar CSV'
                        )}
                    </button>
                </div>

                {/* Exportar PDF */}
                <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-red-600">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                <polyline points="14,2 14,8 20,8" />
                                <line x1="16" y1="13" x2="8" y2="13" />
                                <line x1="16" y1="17" x2="8" y2="17" />
                                <polyline points="10,9 9,9 8,9" />
                            </svg>
                        </div>
                        <div>
                            <h4 className="font-medium text-gray-800">Exportar PDF</h4>
                            <p className="text-sm text-gray-600">Reporte formateado</p>
                        </div>
                    </div>

                    <button
                        onClick={handleExportPDF}
                        disabled={isDisabled || isExporting === 'pdf'}
                        className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                    >
                        {isExporting === 'pdf' ? (
                            <div className="flex items-center justify-center gap-2">
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                Generando...
                            </div>
                        ) : (
                            'Descargar PDF'
                        )}
                    </button>
                </div>
            </div>

            {isDisabled && (
                <p className="text-sm text-amber-600 mt-3 text-center">
                    ⚠️ Selecciona un rango de fechas válido para exportar
                </p>
            )}
        </div>
    );
}
