import { useState } from 'react';
import './App.css';
import List from './components/List';
import { useStore } from './store/store';

function App() {
  const [newItemName, setNewItemName] = useState('');
  const items = useStore((state) => state.items);
  const addItem = useStore((state) => state.addItem);
  const clearItems = useStore((state) => state.clearItems);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = newItemName.trim();

    if (!name) {
      return;
    }

    addItem({ id: crypto.randomUUID(), name });
    setNewItemName('');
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
          <button disabled={!newItemName.trim()} type="submit">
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
