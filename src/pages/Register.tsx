import { useForm } from 'react-hook-form';
import { useState } from 'react';
import api from '../api/client';
import toast from 'react-hot-toast';

interface Form {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export default function RegisterPage() {
    const { register, handleSubmit, formState: { errors }, watch } = useForm<Form>();
    const [loading, setLoading] = useState(false);

    const password = watch('password');

    const onRegister = async (data: Form) => {
        try {
            setLoading(true);
            await api.post('/api/users/register', {
                username: data.username,
                email: data.email,
                password: data.password
            });
            toast.success('Cuenta creada exitosamente');
            // Redirigir directamente al login después del registro exitoso
            window.location.href = '/login';
        } catch (error: unknown) {
            console.error('Registration error:', error);

            // Manejar errores específicos
            if (error && typeof error === 'object' && 'response' in error) {
                const axiosError = error as { response?: { status?: number; data?: { message?: string } } };
                if (axiosError.response?.status === 409) {
                    toast.error('El usuario o email ya existe');
                } else if (axiosError.response?.data?.message) {
                    toast.error(axiosError.response.data.message);
                } else {
                    toast.error('Error al crear la cuenta');
                }
            } else {
                toast.error('Error de conexión');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
            {/* Background decorations */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-32 w-80 h-80 bg-gradient-to-r from-indigo-300 to-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
                <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-gradient-to-r from-purple-300 to-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-pink-300 to-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
            </div>

            <div className="relative bg-white/80 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl w-full max-w-md border border-white/20">
                {/* Logo y navegación */}
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center space-x-2 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center">
                            <span className="text-white font-bold text-xl">F</span>
                        </div>
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            FinGuardian
                        </h1>
                    </div>

                    <a
                        href="/"
                        className="inline-flex items-center text-indigo-600 hover:text-indigo-800 text-sm font-medium transition-colors group"
                    >
                        <span className="group-hover:-translate-x-1 transition-transform duration-300">←</span>
                        <span className="ml-1">Volver al inicio</span>
                    </a>
                </div>

                <form onSubmit={handleSubmit(onRegister)} className="space-y-6">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">
                            Crear cuenta
                        </h2>
                        <p className="text-gray-600">
                            Únete a miles de usuarios que ya confían en FinGuardian
                        </p>
                    </div>

                    <div className="space-y-5">
                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                                Nombre de usuario
                            </label>
                            <div className="relative">
                                <input
                                    id="username"
                                    {...register('username', {
                                        required: 'El usuario es requerido',
                                        minLength: { value: 3, message: 'Mínimo 3 caracteres' },
                                        pattern: { value: /^[a-zA-Z0-9_]+$/, message: 'Solo letras, números y guiones bajos' }
                                    })}
                                    placeholder="Ingresa tu nombre de usuario"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm"
                                />
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                    <span className="text-gray-400 text-lg">👤</span>
                                </div>
                            </div>
                            {errors.username && (
                                <p className="mt-1 text-sm text-red-600">{errors.username.message}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                Correo electrónico
                            </label>
                            <div className="relative">
                                <input
                                    id="email"
                                    type="email"
                                    {...register('email', {
                                        required: 'El email es requerido',
                                        pattern: { value: /^\S+@\S+$/i, message: 'Email inválido' }
                                    })}
                                    placeholder="tu@email.com"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm"
                                />
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                    <span className="text-gray-400 text-lg">📧</span>
                                </div>
                            </div>
                            {errors.email && (
                                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                Contraseña
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    type="password"
                                    {...register('password', {
                                        required: 'La contraseña es requerida',
                                        minLength: { value: 6, message: 'Mínimo 6 caracteres' }
                                    })}
                                    placeholder="Ingresa tu contraseña"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm"
                                />
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                    <span className="text-gray-400 text-lg">🔒</span>
                                </div>
                            </div>
                            {errors.password && (
                                <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                                Confirmar contraseña
                            </label>
                            <div className="relative">
                                <input
                                    id="confirmPassword"
                                    type="password"
                                    {...register('confirmPassword', {
                                        required: 'Confirma tu contraseña',
                                        validate: value => value === password || 'Las contraseñas no coinciden'
                                    })}
                                    placeholder="Confirma tu contraseña"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm"
                                />
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                    <span className="text-gray-400 text-lg">🔐</span>
                                </div>
                            </div>
                            {errors.confirmPassword && (
                                <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>
                            )}
                        </div>
                    </div>

                    <div className="flex items-start">
                        <input
                            type="checkbox"
                            id="terms"
                            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded mt-1"
                            required
                        />
                        <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
                            Acepto los{" "}
                            <a href="#" className="text-indigo-600 hover:text-indigo-800 font-medium">
                                términos y condiciones
                            </a>{" "}
                            y la{" "}
                            <a href="#" className="text-indigo-600 hover:text-indigo-800 font-medium">
                                política de privacidad
                            </a>
                        </label>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3.5 rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 relative overflow-hidden group"
                    >
                        <span className="relative z-10">
                            {loading ? (
                                <div className="flex items-center justify-center">
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                    Creando cuenta...
                                </div>
                            ) : (
                                "Crear cuenta"
                            )}
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                    </button>

                    {/* Enlace para login */}
                    <div className="text-center mt-8 pt-6 border-t border-gray-200">
                        <p className="text-gray-600 text-sm">
                            ¿Ya tienes cuenta?{" "}
                            <a href="/login" className="text-indigo-600 hover:text-indigo-800 font-medium hover:underline transition-colors">
                                Inicia sesión aquí
                            </a>
                        </p>
                    </div>
                </form>

                {/* Trust indicators */}
                <div className="mt-8 text-center">
                    <div className="flex items-center justify-center space-x-4 text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                            <span>🔒</span>
                            <span>Datos protegidos</span>
                        </div>
                        <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                        <div className="flex items-center space-x-1">
                            <span>⚡</span>
                            <span>Registro rápido</span>
                        </div>
                        <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                        <div className="flex items-center space-x-1">
                            <span>✨</span>
                            <span>100% gratuito</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}