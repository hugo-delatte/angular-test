// LEVEL 2 — Service & RxJS

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from '../../../model/Product';

/**
 * Service responsible for fetching products.
 *
 * TODO (LEVEL 2):
 *   Step 1 — `http` is declared as `public` but should be encapsulated.
 *            Fix its visibility and modifier.
 *   Step 2 — `getProducts()` returns `any`. Fix the return type.
 *   Step 3 — `getCategories()` returns `any`. Fix the return type.
 *   Step 4 — Implement `getProductsWithCategory$()`.
 *   Step 5 — Implement `getExpensiveProducts$()`:
 *            return only products whose price is strictly greater than 20.
 */
@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  // TODO (step 1): fix visibility and modifier
  public http: HttpClient;

  constructor(http: HttpClient) {
    this.http = http;
  }

  // TODO (step 2): fix return type
  public getProducts(): any {
    return this.http.get<Product[]>('/assets/data/products.json');
  }

  // TODO (step 3): fix return type
  public getCategories(): any {
    return this.http.get('/assets/data/categories.json');
  }

  // TODO (step 4): implement this method
  public getProductsWithCategory$(): Observable<Product[]> {
    return this.getProducts();
  }

  // TODO (step 5): implement this method
  public getExpensiveProducts$(): Observable<Product[]> {
    return this.getProducts();
  }
}
