import axios from 'axios';

// Configuración dinámica del backend
const getBaseURL = () => {
    // En desarrollo, usar proxy de Vite para evitar problemas de CORS
    if (import.meta.env.MODE === 'development') {
        return ''; // URL relativa, el proxy de Vite redirigirá /api
    }

    // En producción, usar la URL del .env o una por defecto
    return import.meta.env.VITE_API_URL || 'https://your-production-api.com';
};

const api = axios.create({
    baseURL: getBaseURL(),
    withCredentials: true,
    timeout: 10000,
});

export default api;