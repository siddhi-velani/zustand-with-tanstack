import { create } from 'zustand';
import type { Item } from '../types';

type ItemStore = {
  items: Item[];
  addItem: (item: Item) => void;
  updateItem: (id: Item['id'], updates: Partial<Omit<Item, 'id'>>) => void;
  removeItem: (id: Item['id']) => void;
  clearItems: () => void;
};

export const useStore = create<ItemStore>((set) => ({
  items: [
    { id: '1', name: 'Learn React' },
    { id: '2', name: 'Practice TypeScript' },
  ],
  addItem: (item) =>
    set((state) => ({
      items: [...state.items, item],
    })),
  updateItem: (id, updates) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, ...updates } : item,
      ),
    })),
  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),
  clearItems: () => set({ items: [] }),
}));