import { useMemo } from 'react';
import { Habit } from '../models/Habit';

export const useHabitStats = (habits: Habit[]) => {
    const stats = useMemo(() => {
        const total = habits.length;
        const completed = habits.filter(h => h.completed).length;
        const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

        return {
            total,
            completed,
            progress
        };
    }, [habits]);

    return stats;
};