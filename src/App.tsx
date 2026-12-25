import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import './App.css';
import List from './components/List';
import { itemsQueryOptions } from './hooks/useItems';
import { useStore } from './store/store';

function App() {
  const [newItemName, setNewItemName] = useState('');
  const itemsQuery = useQuery(itemsQueryOptions);
  const items = useStore((state) => state.items);
  const isInitialized = useStore((state) => state.isInitialized);
  const initializeItems = useStore((state) => state.initializeItems);
  const addItem = useStore((state) => state.addItem);
  const clearItems = useStore((state) => state.clearItems);

  useEffect(() => {
    if (itemsQuery.data) {
      initializeItems(itemsQuery.data);
    }
  }, [initializeItems, itemsQuery.data]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = newItemName.trim();

    if (!name) {
      return;
    }

    addItem({ id: crypto.randomUUID(), name });
    setNewItemName('');
  }

  if (itemsQuery.isPending || !isInitialized) {
    return (
      <main className="items-app">
        <h1>Items</h1>
        <p role="status">Loading items...</p>
      </main>
    );
  }

  if (itemsQuery.isError) {
    return (
      <main className="items-app">
        <h1>Items</h1>
        <p role="alert">Could not load items: {itemsQuery.error.message}</p>
        <button onClick={() => void itemsQuery.refetch()} type="button">
          Try again
        </button>
      </main>
    );
  }

  return (
    <main className="items-app">
      <h1>Items</h1>
      <form className="add-item-form" onSubmit={handleSubmit}>
        <label htmlFor="new-item">Add an item</label>
        <div className="add-item-controls">
          <input
            id="new-item"
            onChange={(event) => setNewItemName(event.currentTarget.value)}
            value={newItemName}
          />
          <button
            disabled={!newItemName.trim()}
            type="submit"
          >
            Add item
          </button>
        </div>
      </form>
      <div className="list-heading">
        <h2>Item list</h2>
        <button
          disabled={items.length === 0}
          onClick={clearItems}
          type="button"
        >
          Clear items
        </button>
      </div>
      <List items={items} />
    </main>
  );
}

export default App;
