import TransactionList from "../components/TransactionList";

const Transactions = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
            {/* Header Section */}
            <div className="mb-12">
                <div className="bg-white/70 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/20">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                                Mis Transacciones
                            </h1>
                            <p className="text-gray-600 text-lg">
                                Historial completo de ingresos y gastos
                            </p>
                        </div>
                        <div className="hidden md:block">
                            <div className="w-20 h-20 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                                <span className="text-3xl">💳</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Transaction List */}
            <div className="max-w-4xl mx-auto">
                <TransactionList />
            </div>
        </div>
    );
};

export default Transactions;
