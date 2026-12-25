import { useState } from 'react';
import type { Item } from '../types';
import { useStore } from '../store/store';

type ListProps = {
  items: Item[];
};

function List({ items }: ListProps) {
  if (items.length === 0) {
    return <p className="empty-list">No items yet.</p>;
  }

  return (
    <ul className="item-list">
      {items.map((item) => (
        <ItemRow item={item} key={`${item.id}:${item.name}`} />
      ))}
    </ul>
  );
}

function ItemRow({ item }: { item: Item }) {
  const [name, setName] = useState(item.name);
  const updateItem = useStore((state) => state.updateItem);
  const removeItem = useStore((state) => state.removeItem);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const updatedName = name.trim();

    if (updatedName && updatedName !== item.name) {
      updateItem(item.id, { name: updatedName });
    }
  }

  return (
    <li>
      <form className="item-row" onSubmit={handleSubmit}>
        <input
          aria-label={`Update ${item.name}`}
          onChange={(event) => setName(event.currentTarget.value)}
          value={name}
        />
        <button
          disabled={!name.trim() || name.trim() === item.name}
          type="submit"
        >
          Save
        </button>
        <button
          onClick={() => removeItem(item.id)}
          type="button"
        >
          Remove
        </button>
      </form>
    </li>
  );
}

export default List;
