// src/models/Habit.ts

/**
 * Interfaz que define la estructura de datos para un Hábito en la aplicación.
 * Garantiza el tipado estricto en todos los componentes que consuman estos datos.
 */
export interface Habit {
    id: string;
    name: string;
    category: "health" | "productivity" | "mindset" | "fitness" | "other"; // Tipado literal estricto
    frequency: "daily" | "weekly" | "monthly";
    completed: boolean;
}

/**
 * Función utilitaria para formatear la información de un hábito en una cadena legible.
 * @param h - Objeto de tipo Habit
 * @returns string con el formato "Hábito: {name} - Categoría: {category} - Frecuencia: {frequency}"
 */
export const formatHabit = (h: Habit): string => {
    // Requerimiento 1.b: Retornar string estructurado [cite: 19-20]
    return `Hábito: ${h.name} - Categoría: ${h.category} - Frecuencia: ${h.frequency}`;
};