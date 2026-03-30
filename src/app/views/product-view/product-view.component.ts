// LEVEL 4 — NgRx Component

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Product } from '../../model/Product';

/**
 * TODO (LEVEL 4 — step 5): this component is empty. Here is what to do:
 *   1. Inject the NgRx Store into the constructor.
 *   2. Declare a `products$` property of type Observable<Product[]>.
 *   3. In ngOnInit, dispatch the loadProducts() action.
 *   4. Select the product list from the store using productsFeature.selectAll.
 *   5. In the template, display the list using *ngFor and the async pipe.
 */
@Component({
  selector: 'app-product-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-view.component.html',
  styleUrl: './product-view.component.css'
})
export class ProductViewComponent implements OnInit {

  products$: Observable<Product[]> = new Observable();

  constructor() {}

  ngOnInit(): void {
  }
}
