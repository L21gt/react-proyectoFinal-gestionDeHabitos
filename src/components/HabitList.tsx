import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../app/store';
import { GenericList } from './GenericList';
import { HabitCard } from './HabitCard';
import { toggleHabit, deleteHabit } from '../features/habits/habitsSlice';

export const HabitList = () => {
    // Obtenemos la lista de hábitos directamente del estado global de Redux
    const habits = useSelector((state: RootState) => state.habits);
    const dispatch = useDispatch();

    // Si no hay hábitos, mostramos un mensaje amigable
    if (habits.length === 0) {
        return <p style={{ textAlign: 'center', color: '#888' }}>No hay hábitos registrados aún. ¡Comienza agregando uno!</p>;
    }

    return (
        <div>
            <h3>Mis Hábitos</h3>
            {/* Usamos el componente genérico reutilizable */}
            <GenericList
                items={habits}
                renderItem={(habit) => (
                    <HabitCard
                        habit={habit}
                        onToggle={() => dispatch(toggleHabit(habit.id))}
                        onDelete={() => dispatch(deleteHabit(habit.id))}
                    />
                )}
            />
        </div>
    );
};