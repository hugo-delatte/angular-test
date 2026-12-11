import { computed } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { Product } from '../../../model/Product';

export type CartLine = { product: Product; quantity: number };

export const CartStore = signalStore(
  { providedIn: 'root' },
  withState<{ lines: CartLine[] }>({ lines: [] }),

  withComputed(({ lines }) => ({
    totalItems: computed(() => lines().reduce((n, l) => n + l.quantity, 0)),
    totalPrice: computed(() => lines().reduce((n, l) => n + l.quantity * l.product.price, 0)),
  })),

  withMethods((store) => ({
    add(product: Product): void {
      const lines = store.lines();
      patchState(store, {
        lines: lines.some((l) => l.product.id === product.id)
          ? lines.map((l) => (l.product.id === product.id ? { ...l, quantity: l.quantity + 1 } : l))
          : [...lines, { product, quantity: 1 }],
      });
    },
    setQuantity(id: number, quantity: number): void {
      patchState(store, {
        lines: store
          .lines()
          .map((l) => (l.product.id === id ? { ...l, quantity } : l))
          .filter((l) => l.quantity > 0),
      });
    },
    remove(id: number): void {
      patchState(store, { lines: store.lines().filter((l) => l.product.id !== id) });
    },
  }))
);
