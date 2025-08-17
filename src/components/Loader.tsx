export const Loader = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex justify-center items-center">
        <div className="bg-white/70 backdrop-blur-md rounded-3xl p-12 shadow-2xl border border-white/20">
            <div className="flex flex-col items-center space-y-6">
                <div className="relative">
                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                        <div className="absolute inset-2 bg-white rounded-full"></div>
                    </div>
                    <div className="absolute inset-0 animate-pulse">
                        <div className="w-16 h-16 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full opacity-20"></div>
                    </div>
                </div>
                <div className="text-center">
                    <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                        Cargando...
                    </h3>
                    <p className="text-gray-600 text-sm">
                        Preparando tu dashboard financiero
                    </p>
                </div>
            </div>
        </div>
    </div>
);
