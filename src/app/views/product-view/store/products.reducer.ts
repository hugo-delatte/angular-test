// LEVEL 4 — NgRx Reducer

import { createEntityAdapter, EntityState } from '@ngrx/entity';
import { createFeature, createFeatureSelector, createReducer, on } from '@ngrx/store';
import { loadProducts, loadProductsSuccess } from './products.actions';
import { Product } from '../../../model/Product';

export const PRODUCTS_FEATURE_KEY = 'products';

export interface ProductsState extends EntityState<Product> {
  isLoading: boolean;
}

export const productsAdapter = createEntityAdapter<Product>({
  selectId: (product) => product.id as number
});

// TODO (LEVEL 4 — step 2): `isLoading` is not initialized in initialState. Fix it.
export const initialState: ProductsState = productsAdapter.getInitialState({} as ProductsState);

export const productsFeature = createFeature({
  name: PRODUCTS_FEATURE_KEY,
  reducer: createReducer(
    initialState,

    on(loadProducts, (state) => ({
      ...state,
      isLoading: true
    })),

    // TODO (LEVEL 4 — step 3): implement the loadProductsSuccess handler.
    on(loadProductsSuccess, (state, { products }) => {
      return state;
    })
  ),
  extraSelectors: ({ selectProductsState }) => ({
    ...productsAdapter.getSelectors(selectProductsState)
  })
});
