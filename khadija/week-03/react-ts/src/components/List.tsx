import type React from 'react';

interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  getKey: (item: T) => string | number;
}

const List = <T,>({ items, renderItem, getKey }: ListProps<T>) => {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={getKey(item)}>{renderItem(item)}</li>
      ))}
    </ul>
  );
};

export default List;
