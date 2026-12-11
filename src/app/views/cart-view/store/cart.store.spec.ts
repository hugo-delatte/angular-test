import { TestBed } from '@angular/core/testing';
import { Product } from '../../../model/Product';
import { CartStore } from './cart.store';

describe('CartStore', () => {
  const keyboard: Product = { id: 1, name: 'Keyboard', price: 89 };
  const mouse: Product = { id: 2, name: 'Mouse', price: 45 };

  let store: InstanceType<typeof CartStore>;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    store = TestBed.inject(CartStore);
  });

  it('starts empty', () => {
    expect(store.isEmpty()).toBeTrue();
    expect(store.totalItems()).toBe(0);
    expect(store.totalPrice()).toBe(0);
  });

  it('adds a product', () => {
    store.add(keyboard);

    expect(store.lines()).toEqual([{ product: keyboard, quantity: 1 }]);
  });

  it('increases the quantity instead of adding a second line', () => {
    store.add(keyboard);
    store.add(keyboard);

    expect(store.lines().length).toBe(1);
    expect(store.lines()[0]?.quantity).toBe(2);
  });

  it('computes total items and total price', () => {
    store.add(keyboard);
    store.add(keyboard);
    store.add(mouse);

    expect(store.totalItems()).toBe(3);
    expect(store.totalPrice()).toBe(223);
  });

  it('does not drift on decimal prices', () => {
    const cheap: Product = { id: 3, name: 'Cable', price: 0.1 };
    store.add(cheap);
    store.add(cheap);
    store.add(cheap);

    expect(store.totalPrice()).toBe(0.3);
  });

  it('changes the quantity of a line', () => {
    store.add(keyboard);
    store.changeQuantity(1, 2);
    expect(store.lines()[0]?.quantity).toBe(3);

    store.changeQuantity(1, -1);
    expect(store.lines()[0]?.quantity).toBe(2);
  });

  it('removes the line when the quantity goes down to 0', () => {
    store.add(keyboard);
    store.changeQuantity(1, -1);

    expect(store.isEmpty()).toBeTrue();
  });

  it('removes a line', () => {
    store.add(keyboard);
    store.add(mouse);
    store.remove(1);

    expect(store.lines().map((l) => l.product.id)).toEqual([2]);
  });
});
