// LEVEL 4 — NgRx SignalStore

import { inject } from '@angular/core';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { catchError, exhaustMap, of, pipe, tap } from 'rxjs';
import { Product } from '../../../model/Product';
import { ProductsService } from '../services/products.service';

type ProductsState = {
  products: Product[];
  isLoading: boolean;
  // TODO (step 1): there is no way to represent a failed request. Add it.
};

const initialState: ProductsState = {
  products: [],
  isLoading: false,
};

/**
 * TODO (LEVEL 4):
 *   Step 1 — Add an `error` slice to the state (and reset it when a load starts).
 *   Step 2 — Add `productsCount` with `withComputed`.
 *   Step 3 — Implement the success handler: store the products in the state
 *            and stop the loading.
 *   Step 4 — The `catchError` stub swallows the error and pretends it worked.
 *            Replace it with proper error handling (`tapResponse`).
 *   Step 5 — Explain the difference between `patchState` and replacing the
 *            state, and why the state is read-only from the component.
 */
export const ProductsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  // TODO (step 2): withComputed(...)

  withMethods((store, productsService = inject(ProductsService)) => ({
    loadProducts: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        exhaustMap(() =>
          productsService.getProductsWithCategory$().pipe(
            // TODO (step 3): store the products
            tap(() => patchState(store, { isLoading: false })),
            catchError(() => of([]))
          )
        )
      )
    ),
  }))
);
