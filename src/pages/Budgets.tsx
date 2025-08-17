import { useState } from 'react';
import BudgetForm from '../components/BudgetForm';
import BudgetList from '../components/BudgetList';
import { type Budget } from '../hooks/useBudgets';

const Budgets = () => {
    const [showForm, setShowForm] = useState(false);
    const [editingBudget, setEditingBudget] = useState<Budget | null>(null);

    const handleAddBudget = () => {
        setEditingBudget(null);
        setShowForm(true);
    };

    const handleEditBudget = (budget: Budget) => {
        setEditingBudget(budget);
        setShowForm(true);
    };

    const handleFormSuccess = () => {
        setShowForm(false);
        setEditingBudget(null);
    };

    const handleFormCancel = () => {
        setShowForm(false);
        setEditingBudget(null);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
            {/* Header Section */}
            <div className="mb-8">
                <div className="bg-white/70 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/20">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div>
                            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                                Presupuestos
                            </h1>
                            <p className="text-gray-600 text-lg">
                                Controla tus gastos con límites personalizados por categoría
                            </p>
                        </div>

                        <div className="flex items-center space-x-4">
                            <div className="hidden md:flex w-20 h-20 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl items-center justify-center shadow-lg">
                                <span className="text-3xl">💰</span>
                            </div>

                            {!showForm && (
                                <button
                                    onClick={handleAddBudget}
                                    className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center space-x-2"
                                >
                                    <span>➕</span>
                                    <span>Nuevo Presupuesto</span>
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Contenido Principal */}
            <div className="max-w-6xl mx-auto">
                {showForm ? (
                    /* Formulario de Presupuesto */
                    <div className="mb-8">
                        <BudgetForm
                            budget={editingBudget}
                            onSuccess={handleFormSuccess}
                            onCancel={handleFormCancel}
                        />
                    </div>
                ) : (
                    /* Lista de Presupuestos */
                    <div>
                        <div className="mb-6">
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-bold text-gray-900">
                                    Mis Presupuestos
                                </h2>
                                <button
                                    onClick={handleAddBudget}
                                    className="md:hidden bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg text-sm flex items-center space-x-1"
                                >
                                    <span>➕</span>
                                    <span>Nuevo</span>
                                </button>
                            </div>
                            <p className="text-gray-600 mt-1">
                                Gestiona y monitorea tus límites de gasto
                            </p>
                        </div>

                        <BudgetList onEdit={handleEditBudget} />
                    </div>
                )}
            </div>

            {/* Información útil */}
            {!showForm && (
                <div className="max-w-6xl mx-auto mt-8">
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
                        <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mt-1">
                                <span className="text-blue-600">💡</span>
                            </div>
                            <div>
                                <h3 className="font-semibold text-blue-900 mb-2">
                                    Consejos para usar presupuestos efectivamente:
                                </h3>
                                <ul className="text-blue-800 text-sm space-y-1">
                                    <li>• <strong>Sé realista:</strong> Establece límites alcanzables basados en tu historial de gastos</li>
                                    <li>• <strong>Revisa regularmente:</strong> Ajusta tus presupuestos según cambien tus necesidades</li>
                                    <li>• <strong>Usa períodos apropiados:</strong> Presupuestos semanales para gastos variables, mensuales para gastos fijos</li>
                                    <li>• <strong>Actúa en las alertas:</strong> Cuando recibas notificaciones, revisa tus gastos y ajusta si es necesario</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Budgets;
