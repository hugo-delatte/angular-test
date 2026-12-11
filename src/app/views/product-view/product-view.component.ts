import { CurrencyPipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { CartStore } from '../cart-view/store/cart.store';
import { ProductsStore } from './store/products.store';

@Component({
  selector: 'app-product-view',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './product-view.component.html',
  styleUrl: './product-view.component.css'
})
export class ProductViewComponent implements OnInit {

  readonly store = inject(ProductsStore);
  readonly cart = inject(CartStore);

  ngOnInit(): void {
    this.store.loadProducts();
  }
}
