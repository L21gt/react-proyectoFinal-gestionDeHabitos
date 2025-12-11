import React from 'react';
import { Habit } from '../models/Habit';

interface HabitCardProps {
    habit: Habit;
    onToggle: () => void;
    onDelete: () => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({ habit, onToggle, onDelete }) => {
    return (
        <div style={{ 
            border: '1px solid #ccc', 
            borderRadius: '8px', 
            padding: '1rem', 
            margin: '0.5rem 0',
            backgroundColor: habit.completed ? '#e6fffa' : 'white' 
        }}>
            <h3 style={{ 
                textDecoration: habit.completed ? 'line-through' : 'none',
                margin: '0 0 0.5rem 0'
            }}>
                {habit.name}
            </h3>
            
            <p style={{ margin: '0.2rem 0', fontSize: '0.9rem', color: '#666' }}>
                <strong>Categoría:</strong> {habit.category} | <strong>Frecuencia:</strong> {habit.frequency}
            </p>

            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                <button 
                    onClick={onToggle}
                    style={{ 
                        padding: '0.5rem 1rem', 
                        cursor: 'pointer',
                        backgroundColor: habit.completed ? '#f0ad4e' : '#5cb85c',
                        color: 'white', border: 'none', borderRadius: '4px'
                    }}
                >
                    {habit.completed ? 'Desmarcar' : 'Completar'}
                </button>

                <button 
                    onClick={onDelete}
                    style={{ 
                        padding: '0.5rem 1rem', 
                        cursor: 'pointer', 
                        backgroundColor: '#d9534f', 
                        color: 'white', border: 'none', borderRadius: '4px' 
                    }}
                >
                    Eliminar
                </button>
            </div>
        </div>
    );
};