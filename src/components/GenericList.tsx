import React from 'react';

interface GenericListProps<T> {
    items: T[];
    renderItem: (item: T) => React.ReactNode;
}

export const GenericList = <T extends { id: string }>({ items, renderItem }: GenericListProps<T>) => {
    return (
        <ul style={{ listStyleType: 'none', padding: 0 }}>
            {items.map((item) => (
                <li key={item.id} style={{ marginBottom: '10px' }}>
                    {renderItem(item)}
                </li>
            ))}
        </ul>
    );
};