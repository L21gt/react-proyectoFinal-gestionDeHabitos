// src/features/habits/habitsSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Habit } from '../../models/Habit'; // Importamos la interfaz creada en el paso anterior

// Estado inicial: un arreglo vacío de hábitos [cite: 31-32]
const initialState: Habit[] = [];

/**
 * Slice para la gestión de hábitos.
 * Contiene la lógica para agregar, alternar estado y eliminar hábitos.
 */
const habitsSlice = createSlice({
    name: 'habits',
    initialState,
    reducers: {
        // Acción para agregar un nuevo hábito a la lista [cite: 28]
        addHabit: (state, action: PayloadAction<Habit>) => {
            state.push(action.payload);
        },
        // Acción para alternar el estado de 'completed' (toggle) [cite: 29]
        toggleHabit: (state, action: PayloadAction<string>) => {
            // Busamos el hábito por ID
            const habit = state.find(h => h.id === action.payload);
            if (habit) {
                habit.completed = !habit.completed;
            }
        },
        // Acción para eliminar un hábito por su ID [cite: 30]
        deleteHabit: (state, action: PayloadAction<string>) => {
            // Retornamos un nuevo arreglo excluyendo el ID recibido
            return state.filter(h => h.id !== action.payload);
        }
    }
});

// Exportamos las acciones para usarlas en los componentes
export const { addHabit, toggleHabit, deleteHabit } = habitsSlice.actions;

// Exportamos el reducer para registrarlo en el store
export default habitsSlice.reducer;