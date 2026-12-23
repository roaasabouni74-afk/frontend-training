import type React from 'react';

export interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  getKey?: (item: T, index: number) => React.Key;
  emptyMessage?: string;
}

export function List<T>({
  items,
  renderItem,
  getKey,
  emptyMessage = 'لا توجد عناصر للعرض.',
}: ListProps<T>) {
  if (items.length === 0) {
    return <p>{emptyMessage}</p>;
  }

  return (
    <ul>
      {items.map((item, index) => (
        <li key={getKey ? getKey(item, index) : index}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}