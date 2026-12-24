import type { Key, ReactNode } from 'react';

interface ListProps<T> {
  items: T[];
  getKey: (item: T) => Key;
  renderItem: (item: T) => ReactNode;
  emptyMessage?: string;
}

export function List<T>({
  items,
  getKey,
  renderItem,
  emptyMessage = 'لا توجد عناصر.',
}: ListProps<T>) {
  if (items.length === 0) {
    return <p style={{ color: '#64748b' }}>{emptyMessage}</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {items.map((item) => (
        <li key={getKey(item)} style={{ marginBottom: '8px' }}>
          {renderItem(item)}
        </li>
      ))}
    </ul>
  );
}