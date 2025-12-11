import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { addHabit } from '../features/habits/habitsSlice';
import { Habit } from '../models/Habit';

export const HabitForm = () => {
    const dispatch = useDispatch();

    // Configuración de las validaciones con Yup (Requisito 6.b.ii y 6.v)
    const validationSchema = Yup.object({
        name: Yup.string()
            .required('El nombre es requerido')
            .min(3, 'El nombre debe tener al menos 3 caracteres'), 
        category: Yup.string().required('Selecciona una categoría'),
        frequency: Yup.string().required('Selecciona una frecuencia'),
    });

    // Configuración del formulario con Formik (Requisito 6.b.i)
    const formik = useFormik({
        initialValues: {
            name: '',
            category: 'health', // Valor por defecto seguro
            frequency: 'daily'  // Valor por defecto seguro
        },
        validationSchema,
        onSubmit: (values, { resetForm }) => {
            // Creamos el objeto Hábito
            const newHabit: Habit = {
                id: Date.now().toString(), // Generamos un ID único basado en la fecha
                name: values.name,
                // Forzamos el tipado porque sabemos que el select solo tiene opciones válidas
                category: values.category as Habit['category'],
                frequency: values.frequency as Habit['frequency'],
                completed: false
            };

            // Enviamos la acción a Redux (Requisito 6.b.iv)
            dispatch(addHabit(newHabit));
            
            // Limpiamos el formulario (Requisito 6.b.vi)
            resetForm();
        },
    });

    return (
        <form onSubmit={formik.handleSubmit} style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h2>Nuevo Hábito</h2>
            
            {/* Campo Nombre */}
            <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem' }}>Nombre:</label>
                <input
                    id="name"
                    name="name"
                    type="text"
                    onChange={formik.handleChange}
                    value={formik.values.name}
                    style={{ width: '100%', padding: '0.5rem' }}
                />
                {formik.touched.name && formik.errors.name ? (
                    <div style={{ color: 'red', fontSize: '0.8rem', marginTop: '0.2rem' }}>{formik.errors.name}</div>
                ) : null}
            </div>

            {/* Campo Categoría */}
            <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="category" style={{ display: 'block', marginBottom: '0.5rem' }}>Categoría:</label>
                <select
                    id="category"
                    name="category"
                    onChange={formik.handleChange}
                    value={formik.values.category}
                    style={{ width: '100%', padding: '0.5rem' }}
                >
                    <option value="health">Salud</option>
                    <option value="productivity">Productividad</option>
                    <option value="mindset">Mentalidad</option>
                    <option value="fitness">Fitness</option>
                    <option value="other">Otro</option>
                </select>
            </div>

            {/* Campo Frecuencia */}
            <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="frequency" style={{ display: 'block', marginBottom: '0.5rem' }}>Frecuencia:</label>
                <select
                    id="frequency"
                    name="frequency"
                    onChange={formik.handleChange}
                    value={formik.values.frequency}
                    style={{ width: '100%', padding: '0.5rem' }}
                >
                    <option value="daily">Diaria</option>
                    <option value="weekly">Semanal</option>
                    <option value="monthly">Mensual</option>
                </select>
            </div>

            <button type="submit" style={{ padding: '0.5rem 1rem', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Agregar Hábito
            </button>
        </form>
    );
};