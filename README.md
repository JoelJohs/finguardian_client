# FinGuardian Client 🛡️💰

**FinGuardian** es una aplicación web moderna de gestión financiera personal que te ayuda a tomar control de tus finanzas, establecer metas de ahorro y obtener insights inteligentes sobre tus hábitos de gasto.

## ✨ Características Principales

### 📊 Dashboard Inteligente

- **Resumen financiero completo** con métricas clave (ingresos, gastos, ahorros)
- **Gráficos interactivos** para visualizar tendencias de gastos por categoría
- **Análisis de tendencias** mensuales para identificar patrones de consumo
- **Predicciones de IA** basadas en tus patrones de gasto

### 💳 Gestión de Transacciones

- **Registro rápido** de ingresos y gastos
- **Categorización automática** con más de 15 categorías predefinidas
- **Transacciones recurrentes** para automatizar registros repetitivos
- **Historial completo** con filtros avanzados por fecha y categoría

### 🎯 Metas de Ahorro

- **Creación de objetivos** personalizados con fechas límite
- **Seguimiento visual** del progreso con barras de progreso animadas
- **Sistema de depósitos** para ir alcanzando tus metas gradualmente
- **Recomendaciones inteligentes** de ahorro basadas en tu comportamiento

### 💰 Presupuestos Inteligentes

- **Configuración de límites** por categoría de gasto
- **Alertas automáticas** cuando te acerques a los límites establecidos
- **Análisis de cumplimiento** para evaluar tu disciplina financiera
- **Sugerencias de optimización** para mejorar tu gestión

### 📈 Reportes y Análisis

- **Exportación de datos** en formato Excel para análisis externo
- **Análisis con IA** que genera insights personalizados sobre tus finanzas
- **Comparaciones temporales** para evaluar tu progreso financiero

## 🛠️ Tecnologías Utilizadas

### Frontend Core

- **React 19** con TypeScript para una experiencia de usuario moderna y tipada
- **Vite** como bundler para desarrollo rápido y builds optimizados
- **React Router** para navegación SPA fluida

### Styling & UI

- **TailwindCSS 4** para un diseño responsive y moderno
- **Componentes personalizados** con sistema de design consistente
- **Animaciones suaves** para mejorar la experiencia de usuario

### Estado y Datos

- **TanStack Query (React Query)** para manejo eficiente del estado del servidor
- **React Hook Form** para formularios optimizados y validación
- **Axios** para comunicación con la API backend

### Desarrollo

- **TypeScript** para desarrollo tipado y menor cantidad de errores
- **ESLint** con reglas específicas para React y TypeScript
- **Hot Module Replacement (HMR)** para desarrollo en tiempo real

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js 18 o superior
- npm o pnpm
- Backend de FinGuardian ejecutándose (ver `finguardian_backend/README.md`)

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/JoelJohs/finguardian_client.git

# Navegar al directorio del cliente
cd finguardian_client

# Instalar dependencias
npm install
```

### Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
VITE_API_URL=http://localhost:3000
```

### Comandos Disponibles

```bash
# Desarrollo (modo watch con HMR)
npm run dev

# Build para producción
npm run build

# Vista previa del build
npm run preview

# Linting
npm run lint
```

## 📁 Estructura del Proyecto

```
src/
├── api/                    # Configuración de cliente HTTP
├── components/             # Componentes reutilizables
│   ├── forms/             # Formularios específicos
│   ├── charts/            # Gráficos y visualizaciones
│   ├── modals/            # Componentes de modal
│   └── ui/                # Componentes básicos de UI
├── hooks/                  # Custom hooks para lógica reutilizable
├── pages/                  # Páginas principales de la aplicación
├── types/                  # Definiciones de tipos TypeScript
├── utils/                  # Utilidades y helpers
└── Layout.tsx             # Layout principal de la aplicación
```

## 🔐 Autenticación y Seguridad

- **JWT Tokens** para autenticación segura
- **Protección de rutas** con componentes de guard
- **Gestión segura de cookies** para persistencia de sesión
- **Validación de formularios** en cliente y servidor

## 📱 Características de UX/UI

- **Diseño responsive** que funciona en móviles, tablets y desktop
- **Navegación intuitiva** con sidebar colapsible
- **Feedback visual** con toasts y estados de carga
- **Modo oscuro/claro** para preferencia del usuario
- **Animaciones suaves** que mejoran la percepción de velocidad

## 🔄 Integración con Backend

El cliente se comunica con la API REST del backend para:

- Gestión de usuarios y autenticación
- CRUD de transacciones, categorías y presupuestos
- Generación de reportes y análisis de IA
- Sincronización de metas de ahorro en tiempo real

## 🚧 Estado del Desarrollo

### ✅ Características Completadas

- Dashboard principal con métricas básicas
- Gestión completa de transacciones
- Sistema de metas de ahorro funcional
- Autenticación y manejo de usuarios
- Exportación de reportes básicos
- Análisis de IA integrado

### 🔄 En Desarrollo

- Reportes avanzados (Análisis por Categorías, Comparación Mensual, Metas vs Realidad)
- Notificaciones push en tiempo real
- Modo offline con sincronización posterior
- Integración con bancos y fintech

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

---

**FinGuardian** - Tu compañero inteligente para el control financiero personal 🛡️💰
