interface DateRangeSelectorProps {
    startDate: string;
    endDate: string;
    onStartDateChange: (date: string) => void;
    onEndDateChange: (date: string) => void;
    onQuickSelect: (days: number) => void;
}

export default function DateRangeSelector({
    startDate,
    endDate,
    onStartDateChange,
    onEndDateChange,
    onQuickSelect
}: DateRangeSelectorProps) {
    const quickSelectOptions = [
        { label: 'Últimos 7 días', days: 7 },
        { label: 'Últimos 30 días', days: 30 },
        { label: 'Últimos 90 días', days: 90 },
        { label: 'Este año', days: 365 }
    ];

    return (
        <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Seleccionar Período</h3>

            {/* Selector rápido */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
                {quickSelectOptions.map((option) => (
                    <button
                        key={option.days}
                        onClick={() => onQuickSelect(option.days)}
                        className="px-3 py-2 text-sm bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                        {option.label}
                    </button>
                ))}
            </div>

            {/* Selector manual */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Fecha de inicio
                    </label>
                    <input
                        type="date"
                        value={startDate}
                        onChange={(e) => onStartDateChange(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Fecha de fin
                    </label>
                    <input
                        type="date"
                        value={endDate}
                        onChange={(e) => onEndDateChange(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
            </div>
        </div>
    );
}
