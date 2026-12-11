import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
import { exhaustMap, pipe, tap } from 'rxjs';
import { Product } from '../../../model/Product';
import { ProductsService } from '../services/products.service';

type ProductsState = {
  products: Product[];
  isLoading: boolean;
  error: string | null;
};

const initialState: ProductsState = {
  products: [],
  isLoading: false,
  error: null,
};

export const ProductsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withComputed(({ products }) => ({
    productsCount: computed(() => products().length),
  })),

  withMethods((store, productsService = inject(ProductsService)) => ({
    loadProducts: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { isLoading: true, error: null })),
        exhaustMap(() =>
          productsService.getProductsWithCategory$().pipe(
            tapResponse({
              next: (products) => patchState(store, { products, isLoading: false }),
              error: (err: Error) =>
                patchState(store, { error: err.message, isLoading: false }),
            })
          )
        )
      )
    ),
  }))
);
