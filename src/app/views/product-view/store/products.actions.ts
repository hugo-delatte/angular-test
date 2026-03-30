// LEVEL 4 — NgRx Actions

import { createAction, props } from '@ngrx/store';
import { Product } from '../../../model/Product';

export const loadProducts = createAction(
  '[Products] Load Products'
);

export const loadProductsSuccess = createAction(
  '[Products] Load Products Success',
  props<{ products: Product[] }>()
);

// TODO (LEVEL 4 — step 1): the failure action is missing.
// Create `loadProductsFailure` with an `error` property of type string.
