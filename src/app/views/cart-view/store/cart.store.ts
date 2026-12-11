import { computed } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { Product } from '../../../model/Product';

export type CartLine = {
  readonly product: Product;
  readonly quantity: number;
};

type CartState = {
  lines: CartLine[];
};

export const CartStore = signalStore(
  { providedIn: 'root' },
  withState<CartState>({ lines: [] }),

  withComputed(({ lines }) => ({
    isEmpty: computed(() => lines().length === 0),
    totalItems: computed(() => lines().reduce((sum, l) => sum + l.quantity, 0)),
    // summed in cents to avoid floating point drift (0.1 + 0.2)
    totalPrice: computed(
      () => lines().reduce((sum, l) => sum + Math.round(l.product.price * 100) * l.quantity, 0) / 100
    ),
  })),

  withMethods((store) => ({
    add(product: Product): void {
      patchState(store, ({ lines }) => ({
        lines: lines.some((l) => l.product.id === product.id)
          ? lines.map((l) => (l.product.id === product.id ? { ...l, quantity: l.quantity + 1 } : l))
          : [...lines, { product, quantity: 1 }],
      }));
    },

    changeQuantity(productId: number, delta: number): void {
      patchState(store, ({ lines }) => ({
        lines: lines
          .map((l) => (l.product.id === productId ? { ...l, quantity: l.quantity + delta } : l))
          .filter((l) => l.quantity > 0),
      }));
    },

    remove(productId: number): void {
      patchState(store, ({ lines }) => ({
        lines: lines.filter((l) => l.product.id !== productId),
      }));
    },
  }))
);
