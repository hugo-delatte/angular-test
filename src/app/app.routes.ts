import { Routes } from '@angular/router';

import { ProductViewComponent } from './views/product-view/product-view.component';

export const routes: Routes = [
  {
    path: 'products',
    component: ProductViewComponent
  },
  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full'
  }
];
