import { create } from 'zustand';
import type { Item } from '../types';

type ItemStore = {
  items: Item[];
  isInitialized: boolean;
  initializeItems: (items: Item[]) => void;
  addItem: (item: Item) => void;
  updateItem: (id: Item['id'], updates: Partial<Omit<Item, 'id'>>) => void;
  removeItem: (id: Item['id']) => void;
  clearItems: () => void;
};

export const useStore = create<ItemStore>((set) => ({
  items: [],
  isInitialized: false,
  initializeItems: (items) =>
    set((state) =>
      state.isInitialized ? state : { items, isInitialized: true },
    ),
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
  clearItems: () => set({ items: [], isInitialized: true }),
}));