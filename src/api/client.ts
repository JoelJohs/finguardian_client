import axios from 'axios';

// En desarrollo, usar URL relativa para aprovechar el proxy de Vite
// En producción, usar la URL completa del backend
const BASE_URL = import.meta.env.MODE === 'development'
    ? '' // URL relativa, el proxy de Vite redirigirá /api a localhost:3000
    : import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
    timeout: 10000,
});

export default api;