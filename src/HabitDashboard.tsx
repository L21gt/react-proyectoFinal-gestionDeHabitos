import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from './app/store';
import { useHabitStats } from './hooks/useHabitStats';
import { HabitForm } from './components/HabitForm';
import { HabitList } from './components/HabitList';

export const HabitDashboard = () => {
    // Necesitamos los hábitos para calcular las estadísticas
    const habits = useSelector((state: RootState) => state.habits);
    
    // Usamos nuestro hook personalizado para obtener los cálculos
    const { total, completed, progress } = useHabitStats(habits);

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h1 style={{ textAlign: 'center', color: '#333' }}>Gestión de Hábitos</h1>
            
            {/* Sección de Estadísticas */}
            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(3, 1fr)', 
                gap: '10px', 
                marginBottom: '2rem',
                backgroundColor: '#f8f9fa',
                padding: '15px',
                borderRadius: '8px'
            }}>
                <div style={{ textAlign: 'center' }}>
                    <strong>Total</strong>
                    <div style={{ fontSize: '1.5rem' }}>{total}</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <strong>Completados</strong>
                    <div style={{ fontSize: '1.5rem', color: '#28a745' }}>{completed}</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <strong>Progreso</strong>
                    <div style={{ fontSize: '1.5rem', color: '#007bff' }}>{progress}%</div>
                </div>
            </div>

            {/* Formulario de creación */}
            <HabitForm />

            <hr style={{ margin: '2rem 0', border: '0', borderTop: '1px solid #eee' }} />

            {/* Lista de hábitos */}
            <HabitList />
        </div>
    );
};