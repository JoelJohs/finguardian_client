import { useState } from "react";
import { useTransactions } from "../hooks/useTransactions";
import { Loader } from "../components/Loader";
import TransactionModal from "../components/TransactionModal";
import FAB from "../components/FAB";

interface Transaction {
    id: string;
    description: string;
    amount: number | string;
    type: 'income' | 'expense';
    category: {
        name: string;
        icon?: string;
        color?: string;
    };
    created_at: string;
}

interface CategoryData {
    name: string;
    amount: number;
    count: number;
    icon: string;
    color: string;
}

const Transactions = () => {
    const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } = useTransactions();
    const [activeTab, setActiveTab] = useState<'all' | 'income' | 'expense'>('all');
    const [viewMode, setViewMode] = useState<'list' | 'chart'>('list');
    const [modalOpen, setModalOpen] = useState(false);

    // Aplanar todas las transacciones de todas las páginas
    const allTransactions = data?.pages.flatMap(page => page.data) || [];

    // Separar transacciones por tipo
    const incomeTransactions = allTransactions.filter(tx => tx.type === 'income');
    const expenseTransactions = allTransactions.filter(tx => tx.type === 'expense');

    // Calcular totales
    const totalIncome = incomeTransactions.reduce((sum, tx) => sum + Number(tx.amount), 0);
    const totalExpense = expenseTransactions.reduce((sum, tx) => sum + Number(tx.amount), 0);
    const balance = totalIncome - totalExpense;

    // Filtrar transacciones según la pestaña activa
    const getFilteredTransactions = () => {
        switch (activeTab) {
            case 'income':
                return incomeTransactions;
            case 'expense':
                return expenseTransactions;
            default:
                return allTransactions;
        }
    };

    // Agrupar transacciones por categoría para el gráfico
    const getCategoryData = (transactions: Transaction[]) => {
        const categoryMap = new Map();

        transactions.forEach(tx => {
            const categoryName = tx.category?.name || 'Sin categoría';
            const amount = Number(tx.amount);

            if (categoryMap.has(categoryName)) {
                categoryMap.set(categoryName, {
                    ...categoryMap.get(categoryName),
                    amount: categoryMap.get(categoryName).amount + amount,
                    count: categoryMap.get(categoryName).count + 1
                });
            } else {
                categoryMap.set(categoryName, {
                    name: categoryName,
                    amount,
                    count: 1,
                    icon: tx.category?.icon || '📊',
                    color: tx.category?.color || '#64748b'
                });
            }
        });

        return Array.from(categoryMap.values()).sort((a, b) => b.amount - a.amount);
    };

    const TransactionCard = ({ tx }: { tx: Transaction }) => (
        <div className="group bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex justify-between items-center">
                <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg ${tx.type === 'income'
                        ? 'bg-gradient-to-r from-green-500 to-emerald-600'
                        : 'bg-gradient-to-r from-red-500 to-pink-600'
                        }`}>
                        <span className="text-white text-xl">
                            {tx.category?.icon || (tx.type === 'income' ? '💰' : '💳')}
                        </span>
                    </div>
                    <div>
                        <p className="font-bold text-gray-900 text-lg">{tx.description}</p>
                        <p className="text-sm text-gray-600 font-medium">{tx.category?.name || 'Sin categoría'}</p>
                        <p className="text-xs text-gray-500 mt-1">
                            {new Date(tx.created_at).toLocaleDateString('es-ES', {
                                weekday: 'short',
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                            })}
                        </p>
                    </div>
                </div>
                <div className="text-right">
                    <p className={`font-bold text-2xl ${tx.type === 'income'
                        ? 'bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent'
                        : 'bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent'
                        }`}>
                        {tx.type === 'income' ? '+' : '-'}${Number(tx.amount).toFixed(2)}
                    </p>
                    <p className={`text-sm font-medium ${tx.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                        {tx.type === 'income' ? 'Ingreso' : 'Gasto'}
                    </p>
                </div>
            </div>
        </div>
    );

    const CategoryChart = ({ data, type }: { data: CategoryData[], type: 'income' | 'expense' }) => {
        const total = data.reduce((sum, item) => sum + item.amount, 0);
        const maxAmount = Math.max(...data.map(item => item.amount));

        return (
            <div className="space-y-4">
                {data.slice(0, 8).map((item) => {
                    const percentage = total > 0 ? (item.amount / total) * 100 : 0;
                    const barWidth = total > 0 ? (item.amount / maxAmount) * 100 : 0;

                    return (
                        <div key={item.name} className="bg-white/50 rounded-xl p-4 hover:bg-white/70 transition-all duration-300">
                            <div className="flex justify-between items-center mb-2">
                                <div className="flex items-center space-x-3">
                                    <span className="text-lg">{item.icon}</span>
                                    <div>
                                        <p className="font-semibold text-gray-900">{item.name}</p>
                                        <p className="text-sm text-gray-600">{item.count} transacción{item.count !== 1 ? 'es' : ''}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className={`font-bold text-lg ${type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                                        ${item.amount.toFixed(2)}
                                    </p>
                                    <p className="text-sm text-gray-500">{percentage.toFixed(1)}%</p>
                                </div>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className={`h-2 rounded-full transition-all duration-1000 ${type === 'income'
                                        ? 'bg-gradient-to-r from-green-500 to-emerald-600'
                                        : 'bg-gradient-to-r from-red-500 to-pink-600'
                                        }`}
                                    style={{ width: `${barWidth}%` }}
                                ></div>
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
                <Loader />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
            {/* Header Section */}
            <div className="mb-8">
                <div className="bg-white/70 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/20">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div>
                            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                                Mis Transacciones
                            </h1>
                            <p className="text-gray-600 text-lg">
                                Análisis completo de ingresos y gastos
                            </p>
                        </div>

                        {/* Stats Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
                            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-2xl border border-green-200">
                                <p className="text-sm font-medium text-green-700">Ingresos Totales</p>
                                <p className="text-2xl font-bold text-green-600">${totalIncome.toFixed(2)}</p>
                                <p className="text-xs text-green-600">{incomeTransactions.length} transacciones</p>
                            </div>
                            <div className="bg-gradient-to-r from-red-50 to-pink-50 p-4 rounded-2xl border border-red-200">
                                <p className="text-sm font-medium text-red-700">Gastos Totales</p>
                                <p className="text-2xl font-bold text-red-600">${totalExpense.toFixed(2)}</p>
                                <p className="text-xs text-red-600">{expenseTransactions.length} transacciones</p>
                            </div>
                            <div className={`bg-gradient-to-r p-4 rounded-2xl border ${balance >= 0
                                ? 'from-blue-50 to-indigo-50 border-blue-200'
                                : 'from-orange-50 to-red-50 border-orange-200'
                                }`}>
                                <p className={`text-sm font-medium ${balance >= 0 ? 'text-blue-700' : 'text-orange-700'}`}>
                                    Balance
                                </p>
                                <p className={`text-2xl font-bold ${balance >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
                                    ${balance.toFixed(2)}
                                </p>
                                <p className={`text-xs ${balance >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
                                    {balance >= 0 ? 'Positivo' : 'Negativo'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="mb-6 bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
                <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
                    {/* Tab Buttons */}
                    <div className="flex bg-gray-100 rounded-xl p-1">
                        {[
                            { key: 'all', label: 'Todas', icon: '📊' },
                            { key: 'income', label: 'Ingresos', icon: '💰' },
                            { key: 'expense', label: 'Gastos', icon: '💳' }
                        ].map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => setActiveTab(tab.key as 'all' | 'income' | 'expense')}
                                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 ${activeTab === tab.key
                                        ? 'bg-white shadow-md text-indigo-600'
                                        : 'text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                <span>{tab.icon}</span>
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* View Mode Toggle */}
                    <div className="flex bg-gray-100 rounded-xl p-1">
                        {[
                            { key: 'list', label: 'Lista', icon: '📋' },
                            { key: 'chart', label: 'Gráficos', icon: '📊' }
                        ].map((mode) => (
                            <button
                                key={mode.key}
                                onClick={() => setViewMode(mode.key as 'list' | 'chart')}
                                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 ${viewMode === mode.key
                                        ? 'bg-white shadow-md text-purple-600'
                                        : 'text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                <span>{mode.icon}</span>
                                <span>{mode.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Content Area */}
            <div className="max-w-7xl mx-auto">
                {viewMode === 'chart' ? (
                    /* Chart View */
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {(activeTab === 'all' || activeTab === 'income') && incomeTransactions.length > 0 && (
                            <div className="bg-white/70 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/20">
                                <div className="flex items-center space-x-3 mb-6">
                                    <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                                        <span className="text-white text-lg">💰</span>
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900">Ingresos por Categoría</h3>
                                        <p className="text-sm text-gray-600">Total: ${totalIncome.toFixed(2)}</p>
                                    </div>
                                </div>
                                <CategoryChart data={getCategoryData(incomeTransactions)} type="income" />
                            </div>
                        )}

                        {(activeTab === 'all' || activeTab === 'expense') && expenseTransactions.length > 0 && (
                            <div className="bg-white/70 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/20">
                                <div className="flex items-center space-x-3 mb-6">
                                    <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-pink-600 rounded-xl flex items-center justify-center">
                                        <span className="text-white text-lg">💳</span>
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900">Gastos por Categoría</h3>
                                        <p className="text-sm text-gray-600">Total: ${totalExpense.toFixed(2)}</p>
                                    </div>
                                </div>
                                <CategoryChart data={getCategoryData(expenseTransactions)} type="expense" />
                            </div>
                        )}
                    </div>
                ) : (
                    /* List View */
                    <div className="space-y-4">
                        {getFilteredTransactions().map((tx) => (
                            <TransactionCard key={tx.id} tx={tx} />
                        ))}

                        {hasNextPage && (
                            <div className="flex justify-center mt-8">
                                <button
                                    onClick={() => fetchNextPage()}
                                    disabled={isFetchingNextPage}
                                    className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                                >
                                    {isFetchingNextPage ? (
                                        <div className="flex items-center space-x-2">
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            <span>Cargando más...</span>
                                        </div>
                                    ) : (
                                        'Ver más transacciones'
                                    )}
                                </button>
                            </div>
                        )}

                        {getFilteredTransactions().length === 0 && (
                            <div className="text-center py-12 bg-white/70 backdrop-blur-md rounded-3xl shadow-xl border border-white/20">
                                <div className="w-24 h-24 bg-gradient-to-r from-gray-400 to-gray-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                                    <span className="text-4xl">
                                        {activeTab === 'income' ? '💰' : activeTab === 'expense' ? '💳' : '📋'}
                                    </span>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                    No hay {activeTab === 'income' ? 'ingresos' : activeTab === 'expense' ? 'gastos' : 'transacciones'}
                                </h3>
                                <p className="text-gray-600 mb-6">
                                    {activeTab === 'income'
                                        ? 'Aún no tienes ingresos registrados.'
                                        : activeTab === 'expense'
                                            ? 'Aún no tienes gastos registrados.'
                                            : 'Aún no tienes transacciones registradas.'
                                    } ¡Comienza agregando una!
                                </p>
                                <button
                                    onClick={() => setModalOpen(true)}
                                    className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                                >
                                    Agregar Transacción
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* FAB para agregar nueva transacción */}
            <FAB onClick={() => setModalOpen(true)} />

            {/* Modal para agregar/editar transacciones */}
            <TransactionModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
            />
        </div>
    );
};

export default Transactions;
