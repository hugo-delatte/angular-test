import { Routes } from '@angular/router';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';

import { ProductViewComponent } from './views/product-view/product-view.component';
import { CartViewComponent } from './views/cart-view/cart-view.component';
import { productsFeature } from './views/product-view/store/products.reducer';
import { ProductsEffects } from './views/product-view/store/products.effects';

export const routes: Routes = [
  {
    path: 'products',
    providers: [
      provideState(productsFeature),
      provideEffects(ProductsEffects)
    ],
    component: ProductViewComponent
  },
  {
    path: 'cart',
    component: CartViewComponent
  },
  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full'
  }
];
