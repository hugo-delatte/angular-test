import { Routes } from '@angular/router';

import { ProductViewComponent } from './views/product-view/product-view.component';

import { CartViewComponent } from './views/cart-view/cart-view.component';

export const routes: Routes = [
  {
    path: 'products',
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
