// LEVEL 4 — NgRx Effects

import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ProductsService } from '../services/products.service';
import { loadProducts, loadProductsSuccess } from './products.actions';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { of } from 'rxjs';

/**
 * TODO (LEVEL 4 — step 4): two issues in this effect.
 *
 *   Issue 1 — The wrong flattening operator is used.
 *             If the user triggers the action multiple times, multiple HTTP
 *             requests will fire in parallel. Fix this.
 *
 *   Issue 2 — Error handling is incomplete. Replace the stub catchError
 *             with a proper dispatch of loadProductsFailure.
 */
@Injectable()
export class ProductsEffects {

  constructor(
    private readonly actions$: Actions,
    private readonly productsService: ProductsService
  ) {}

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadProducts),
      mergeMap(() =>
        this.productsService.getProductsWithCategory$().pipe(
          map(products => loadProductsSuccess({ products })),
          catchError(() => of(loadProductsSuccess({ products: [] })))
        )
      )
    )
  );
}
