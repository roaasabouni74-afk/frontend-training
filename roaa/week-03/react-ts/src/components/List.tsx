import type { Key, ReactNode } from 'react';

interface ListProps<T> {
  items: T[];
  getKey: (item: T) => Key;
  renderItem: (item: T) => ReactNode;
  emptyMessage?: string;
}

export function List<T>({ items, getKey, renderItem, emptyMessage = 'لا توجد عناصر.' }: ListProps<T>) {
  if (items.length === 0) {
    return <p>{emptyMessage}</p>;
  }
  return (
    <ul>
      {items.map((item) => (
        <li key={getKey(item)}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}
