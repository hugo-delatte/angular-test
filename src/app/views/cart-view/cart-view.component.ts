import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartStore } from './store/cart.store';

@Component({
  selector: 'app-cart-view',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart-view.component.html',
  styleUrl: './cart-view.component.css'
})
export class CartViewComponent {
  readonly cart = inject(CartStore);
}
