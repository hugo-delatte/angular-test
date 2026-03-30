// LEVEL 3 — Angular Signals

import { Component, computed, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../model/Product';

/**
 * Cart component using Angular Signals.
 *
 * TODO (LEVEL 3):
 *   Step 1 — Implement `totalItems` to return the number of items in the cart.
 *   Step 2 — Implement `totalPrice` to return the sum of all prices.
 *   Step 3 — Implement `addToCart(product)`.
 *   Step 4 — Implement `removeFromCart(id)`.
 *   Bonus  — Uncomment the `cartLogger` block and explain when it triggers.
 */
@Component({
  selector: 'app-cart-view',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="cart">
      <h2>Cart ({{ totalItems() }} item{{ totalItems() > 1 ? 's' : '' }})</h2>
      <p>Total: {{ totalPrice() }} $</p>

      <ul>
        <li *ngFor="let item of cartItems()">
          {{ item.name }} — {{ item.price }} $
          <button (click)="removeFromCart(item.id!)">Remove</button>
        </li>
      </ul>

      <p *ngIf="cartItems().length === 0">Your cart is empty.</p>
    </div>
  `
})
export class CartViewComponent {

  cartItems = signal<Product[]>([]);

  // TODO (step 1)
  totalItems = computed(() => {
    return 0;
  });

  // TODO (step 2)
  totalPrice = computed(() => {
    return 0;
  });

  // Bonus — uncomment and explain when this triggers
  // readonly cartLogger = effect(() => {
  //   console.log('[CartView] Cart updated:', this.cartItems());
  // });

  // TODO (step 3)
  addToCart(product: Product): void {
  }

  // TODO (step 4)
  removeFromCart(id: number): void {
  }
}
