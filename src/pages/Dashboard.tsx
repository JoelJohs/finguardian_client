
import { useAuth } from "../hooks/useAuth";
import { useSummary } from "../hooks/useSumary"; // Mantener el nombre existente (con el typo)
import { Loader } from "../components/Loader";

const Dashboard = () => {
    const { user } = useAuth();
    const { data: summaryData, isLoading, error } = useSummary();

    if (isLoading) {
        return <Loader />;
    }

    if (error) {
        return (
            <div className="p-6">
                <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
                    Error al cargar los datos del dashboard. Por favor, intenta de nuevo.
                </div>
            </div>
        );
    }

    return (
        <div className="p-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    ¡Bienvenido, {user?.username || 'Usuario'}!
                </h1>
                <p className="text-gray-600 mt-2">
                    Aquí tienes un resumen de tu actividad financiera
                </p>
            </div>

            {/* Grid de cards de resumen */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-sm font-medium text-gray-500">Balance Total</h3>
                    <p className="text-2xl font-bold text-green-600">
                        ${summaryData?.summary?.balance?.toFixed(2) || '0.00'}
                    </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-sm font-medium text-gray-500">Ingresos del Mes</h3>
                    <p className="text-2xl font-bold text-blue-600">
                        ${summaryData?.summary?.income?.toFixed(2) || '0.00'}
                    </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-sm font-medium text-gray-500">Gastos del Mes</h3>
                    <p className="text-2xl font-bold text-red-600">
                        ${summaryData?.summary?.expense?.toFixed(2) || '0.00'}
                    </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-sm font-medium text-gray-500">Ahorro del Mes</h3>
                    <p className="text-2xl font-bold text-purple-600">
                        ${summaryData?.summary?.balance?.toFixed(2) || '0.00'}
                    </p>
                </div>
            </div>

            {/* Secciones adicionales */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">
                        Transacciones Recientes
                    </h2>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 border rounded">
                            <span>Compra - Supermercado</span>
                            <span className="text-red-600">-$45.67</span>
                        </div>
                        <div className="flex justify-between items-center p-3 border rounded">
                            <span>Depósito - Salario</span>
                            <span className="text-green-600">+$2,500.00</span>
                        </div>
                        <div className="flex justify-between items-center p-3 border rounded">
                            <span>Pago - Netflix</span>
                            <span className="text-red-600">-$14.99</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">
                        Categorías de Gasto
                    </h2>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span>Alimentación</span>
                            <div className="flex items-center space-x-2">
                                <div className="w-24 bg-gray-200 rounded-full h-2">
                                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                                </div>
                                <span className="text-sm">$680</span>
                            </div>
                        </div>
                        <div className="flex justify-between items-center">
                            <span>Transporte</span>
                            <div className="flex items-center space-x-2">
                                <div className="w-24 bg-gray-200 rounded-full h-2">
                                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '40%' }}></div>
                                </div>
                                <span className="text-sm">$420</span>
                            </div>
                        </div>
                        <div className="flex justify-between items-center">
                            <span>Entretenimiento</span>
                            <div className="flex items-center space-x-2">
                                <div className="w-24 bg-gray-200 rounded-full h-2">
                                    <div className="bg-purple-600 h-2 rounded-full" style={{ width: '25%' }}></div>
                                </div>
                                <span className="text-sm">$260</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard