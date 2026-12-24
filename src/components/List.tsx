import type { Item } from '../types';
import { useStore } from '../store/store';

type ListProps = {
  items: Item[];
};

function List({ items }: ListProps) {
  const updateItem = useStore((state) => state.updateItem);
  const removeItem = useStore((state) => state.removeItem);

  if (items.length === 0) {
    return <p className="empty-list">No items yet.</p>;
  }

  return (
    <ul className="item-list">
      {items.map((item) => (
        <li className="item-row" key={item.id}>
          <input
            aria-label={`Update ${item.name}`}
            onChange={(event) =>
              updateItem(item.id, { name: event.currentTarget.value })
            }
            value={item.name}
          />
          <button type="button" onClick={() => removeItem(item.id)}>
            Remove
          </button>
        </li>
      ))}
    </ul>
  );
}

export default List;
