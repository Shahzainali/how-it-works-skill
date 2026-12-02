import { create } from "zustand";

// One shared cart for the whole app. Any component can read or change it.
export const useCart = create((set) => ({
  items: [], // [{ id, name, price, qty }]  price is in cents
  add: (product) =>
    set((state) => ({ items: [...state.items, { ...product, qty: 1 }] })),
  clear: () => set({ items: [] }),
}));
