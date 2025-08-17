import { useTransactions } from '../hooks/useTransactions';
import { Loader } from './Loader';

interface Transaction {
    id: string;
    description: string;
    amount: number;
    type: 'income' | 'expense';
    category: {
        name: string;
    };
    created_at: string;
}

export default function TransactionList() {
    const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } = useTransactions();

    if (isLoading) {
        return <Loader />;
    }

    return (
        <div className="space-y-6">
            {data?.pages.map((page, i) => (
                <div key={i} className="space-y-4">
                    {page.data.map((tx: Transaction) => (
                        <div
                            key={tx.id}
                            className="group bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="flex justify-between items-center">
                                <div className="flex items-center space-x-4">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg ${tx.type === 'income'
                                            ? 'bg-gradient-to-r from-green-500 to-emerald-600'
                                            : 'bg-gradient-to-r from-red-500 to-pink-600'
                                        }`}>
                                        <span className="text-white text-xl">
                                            {tx.type === 'income' ? '💰' : '💳'}
                                        </span>
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900 text-lg">{tx.description}</p>
                                        <p className="text-sm text-gray-600 font-medium">{tx.category.name}</p>
                                        <p className="text-xs text-gray-500 mt-1">
                                            {new Date(tx.created_at).toLocaleDateString('es-ES', {
                                                year: 'numeric',
                                                month: 'short',
                                                day: 'numeric'
                                            })}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className={`font-bold text-2xl ${tx.type === 'income'
                                            ? 'bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent'
                                            : 'bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent'
                                        }`}>
                                        {tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)}
                                    </p>
                                    <p className={`text-sm font-medium ${tx.type === 'income' ? 'text-green-600' : 'text-red-600'
                                        }`}>
                                        {tx.type === 'income' ? 'Ingreso' : 'Gasto'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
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
                                <span>Cargando...</span>
                            </div>
                        ) : (
                            'Ver más transacciones'
                        )}
                    </button>
                </div>
            )}

            {!hasNextPage && data?.pages.length && data.pages[0].data.length > 0 && (
                <div className="text-center py-8">
                    <p className="text-gray-500 font-medium">
                        🎉 Has visto todas las transacciones
                    </p>
                </div>
            )}

            {data?.pages.length === 1 && data.pages[0].data.length === 0 && (
                <div className="text-center py-12">
                    <div className="w-24 h-24 bg-gradient-to-r from-gray-400 to-gray-500 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                        <span className="text-4xl">📋</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                        No hay transacciones
                    </h3>
                    <p className="text-gray-600">
                        Aún no tienes transacciones registradas. ¡Comienza agregando una!
                    </p>
                </div>
            )}
        </div>
    );
}
