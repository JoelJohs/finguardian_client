import { createBrowserRouter } from "react-router";
import HomeWithRedirect from "./components/HomeWithRedirect";
import Login from "./pages/Login";
import RegisterPage from "./pages/Register";
import UserLayout from "./components/UserLayout";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Budgets from "./pages/Budgets";
import Savings from "./pages/Savings";
import CategoryAnalysis from "./pages/CategoryAnalysis";
import Reports from "./pages/Reports";
import ProtectedRoute from "./components/ProtectedRoute";

const router = createBrowserRouter([
    // Ruta pública - Landing/Home page (con redirección automática si está logueado)
    {
        path: "/",
        element: <HomeWithRedirect />
    },
    // Ruta pública - Login
    {
        path: "/login",
        element: <Login />
    },
    // Ruta pública - Register
    {
        path: "/register",
        element: <RegisterPage />
    },
    // Rutas protegidas del usuario - /{username}/*
    {
        path: "/:username",
        element: (
            <ProtectedRoute>
                <UserLayout />
            </ProtectedRoute>
        ),
        children: [
            {
                path: "",
                element: <Dashboard />
            },
            {
                path: "transactions",
                element: <Transactions />
            },
            {
                path: "budgets",
                element: <Budgets />
            },
            {
                path: "savings",
                element: <Savings />
            },
            {
                path: "analysis",
                element: <CategoryAnalysis />
            },
            {
                path: "reports",
                element: <Reports />
            },
            // Aquí puedes agregar más rutas del usuario como:
            // {
            //     path: "transactions",
            //     element: <Transactions />
            // },
            // {
            //     path: "budget",
            //     element: <Budget />
            // },
            // {
            //     path: "settings",
            //     element: <Settings />
            // }
        ]
    }
]);

export default router;