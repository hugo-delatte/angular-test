import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from '../../../model/Product';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor(private readonly http: HttpClient) {}

  public getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>('/assets/data/products.json');
  }

  public getCategories(): Observable<Record<string, string>> {
    return this.http.get<Record<string, string>>('/assets/data/categories.json');
  }

  public getProductsWithCategory$(): Observable<Product[]> {
    return forkJoin([this.getProducts(), this.getCategories()]).pipe(
      map(([products, categories]) =>
        products.map(product => ({ ...product, category: categories[product.name] }))
      )
    );
  }

  public getExpensiveProducts$(): Observable<Product[]> {
    return this.getProducts().pipe(
      map(products => products.filter(p => p.price > 20))
    );
  }
}
