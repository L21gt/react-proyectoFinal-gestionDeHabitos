```text
Luis Ruben Velasquez Garcia
Carnet 24011341
Proyecto Final - Gestion de Habitos
Curso React avanzado - 4to semestre
Universidad Galileo - Desarrollador Fullstack
```

# HabitTracker - Gestión de Hábitos 📝

Proyecto final para el curso de **React Avanzado** de la Universidad Galileo. Esta aplicación permite a los usuarios administrar sus hábitos personales, marcar su progreso y visualizar estadísticas en tiempo real.

## 🚀 Tecnologías Utilizadas

El proyecto ha sido desarrollado utilizando un stack moderno y tipado estrictamente:

- **React (Vite)**: Framework principal para la interfaz de usuario.
- **TypeScript**: Lenguaje utilizado para garantizar la seguridad de tipos y evitar errores en tiempo de ejecución.
- **Redux Toolkit**: Gestión del estado global para la lista de hábitos.
- **Formik & Yup**: Manejo avanzado de formularios y validación de esquemas.
- **CSS (Inline)**: Estilos directos para una interfaz limpia y rápida.

## 📋 Funcionalidades Principales

1.  **Creación de Hábitos**: Formulario validado para agregar hábitos con nombre, categoría y frecuencia.
2.  **Gestión de Estado**: Posibilidad de marcar hábitos como completados o eliminarlos de la lista.
3.  **Estadísticas en Tiempo Real**: Cálculo automático del progreso total utilizando Hooks optimizados.
4.  **Persistencia de Sesión**: Gestión de datos en memoria mediante Redux.

## 🛠️ Instalación y Ejecución

Sigue estos pasos para ejecutar el proyecto en tu entorno local:

1.  **Instalar dependencias**:
    Asegúrate de estar en la carpeta del proyecto y ejecuta:

    ```bash
    npm install
    ```

2.  **Iniciar el servidor de desarrollo**:

    ```bash
    npm run dev
    ```

3.  **Acceder a la aplicación**:
    Abre tu navegador en la dirección que muestra la terminal (usualmente `http://localhost:5173/`).

## 📂 Estructura del Proyecto

El código está organizado siguiendo buenas prácticas de separación de responsabilidades:

```text
src/
├── app/            # Configuración del Store de Redux
├── components/     # Componentes de UI (HabitCard, HabitList, HabitForm)
├── features/       # Lógica de negocio y Slices de Redux (habitsSlice)
├── hooks/          # Hooks personalizados (useHabitStats)
├── models/         # Definiciones de tipos e interfaces (Habit.ts)
├── HabitDashboard  # Componente contenedor principal
└── main.tsx        # Punto de entrada de la aplicación
```

---

### 🔍 Puntos Clave de la Implementación (Rúbrica)

Este proyecto cumple con los requerimientos técnicos avanzados solicitados:

- Componentes Genéricos: Implementación de `<GenericList />` capaz de renderizar listas de cualquier tipo de dato `<T>`.

- Hooks Personalizados & Optimización: Uso de `useHabitStats` con `useMemo` para evitar recálculos innecesarios de las estadísticas.

- Redux Toolkit: Implementación de `createSlice` para acciones atómicas (`add`, `toggle`, `delete`).

- Validación: Uso de `Yup` para asegurar que los hábitos tengan un nombre válido (mín. 3 caracteres) y campos requeridos.
