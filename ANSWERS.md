# Answer Key — Angular Senior Technical Test

> For the interviewer only.

---

## Recommended timing (45 min)

| Time | Level | Estimated duration |
|---|---|---|
| 0-2 min | Introduction — run `npm start`, walk through the structure | 2 min |
| 2-10 min | Level 1 — TypeScript model | 8 min |
| 10-25 min | Level 2 — Service & RxJS | 15 min |
| 25-37 min | Level 3 — Signals | 12 min |
| 37-45 min | Level 4 — NgRx | 8 min (partial) |

---

## Level 1 — TypeScript Model

### Hints (if the candidate is stuck)
- "How would you prevent a property from being reassigned after creation?"
- "Are all these properties truly optional, or only some of them?"

### Solution

```typescript
export interface Product {
  readonly id: number;
  readonly name: string;
  readonly price: number;
  readonly category?: string;
}
```

### What to validate
- `id`, `name`, `price`: `?` removed (required)
- `readonly` added on all properties
- `category` remains optional — it is enriched after the HTTP fetch (in the service)

### Discussion points
- `readonly` is a **compile-time** protection only. At JavaScript runtime the object remains mutable. For runtime immutability: `Object.freeze()`.
- `interface` is erased at compile time (structural typing). `class` exists at runtime, can have a constructor, methods, and a valid `instanceof` check.
- `strict: true` in `tsconfig.json` enables `strictNullChecks`, `noImplicitAny`, `strictFunctionTypes`, etc. A senior candidate should mention this spontaneously.

---

## Level 2 — Service & RxJS

### Hints (if the candidate is stuck)

**Step 1** — "Who should be responsible for managing `HttpClient`: the consumer or the class itself?"

**Step 4** — "You have two HTTP calls that need to run in parallel and both need to complete before you can combine their results. Which RxJS operator does that?"
- Hint if still stuck: `forkJoin([obs1, obs2]).pipe(map(([result1, result2]) => ...))`

**Step 5** — "The Observable emits a single array. You want to keep only some items from that array. How would you do that with a regular JavaScript array?"
- Hint if still stuck: `pipe(map(products => products.filter(...)))`

### Solution

```typescript
@Injectable({ providedIn: 'root' })
export class ProductsService {

  // Step 1: private readonly
  constructor(private readonly http: HttpClient) {}

  // Step 2
  public getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>('/assets/data/products.json');
  }

  // Step 3
  public getCategories(): Observable<Record<string, string>> {
    return this.http.get<Record<string, string>>('/assets/data/categories.json');
  }

  // Step 4
  public getProductsWithCategory$(): Observable<Product[]> {
    return forkJoin([
      this.getProducts(),
      this.getCategories()
    ]).pipe(
      map(([products, categories]) =>
        products.map(product => ({
          ...product,
          category: categories[product.name]
        }))
      )
    );
  }

  // Step 5
  public getExpensiveProducts$(): Observable<Product[]> {
    return this.getProducts().pipe(
      map(products => products.filter(p => p.price > 20))
    );
  }
}
```

### Discussion points
- `forkJoin`: waits for all observables to complete, then emits an array of their last values. Suited for HTTP calls (which complete after a single emit).
- `combineLatest`: emits whenever any source observable emits. Suited for continuous streams (e.g. two reactive forms).
- `zip`: pairs elements position by position. Rarely used with HTTP.
- `public http`: anti-pattern — exposes the internal implementation, violates encapsulation, and makes unit tests harder.
- `getExpensiveProducts$`: the HTTP Observable emits a single array, so we filter array elements inside a `map`. Using the RxJS `filter` operator directly on the Observable would filter the entire array emission, not individual items.

---

## Level 3 — Angular Signals

### Hints (if the candidate is stuck)

**Step 1** — "A `computed` is just a function that reads from a signal. How would you get the length of the `cartItems` array?"
- Hint if still stuck: `computed(() => this.cartItems().length)`

**Step 2** — "How would you sum all prices from a regular JavaScript array?"
- Hint if still stuck: `cartItems().reduce((sum, p) => sum + (p.price ?? 0), 0)`

**Steps 3 & 4** — "To mutate a signal while keeping the previous value, use `.update()` instead of `.set()`."
- Hint if still stuck: `this.cartItems.update(items => [...items, product])`

**Bonus (effect)** — "When does this log? Once? Every render? Try adding an item and observe the console."

### Solution

```typescript
cartItems = signal<Product[]>([]);

totalItems = computed(() => this.cartItems().length);

totalPrice = computed(() =>
  this.cartItems().reduce((sum, p) => sum + (p.price ?? 0), 0)
);

readonly cartLogger = effect(() => {
  console.log('[CartView] Cart updated:', this.cartItems());
});

addToCart(product: Product): void {
  this.cartItems.update(items => [...items, product]);
}

removeFromCart(id: number): void {
  this.cartItems.update(items => items.filter(p => p.id !== id));
}
```

### Discussion points
- `signal`: mutable reactive value. Read with `signal()`, mutate with `.set()` or `.update()`.
- `computed`: derived value, automatically recalculated when its dependencies change. **Lazy** and **memoized**. Must not have side effects (no HTTP calls, no mutations).
- `effect`: runs once on init, then on every change to any signal read inside it. Use sparingly.
- Signals vs RxJS: Signals are simpler for synchronous local state. RxJS remains superior for complex async streams, debouncing, and combining multiple sources.
- Signals vs NgRx: NgRx for global state shared across multiple components/features, with DevTools and time-travel debugging. Signals for component-local state.

---

## Level 4 — NgRx

### Hints (if the candidate is stuck)

**Step 1** — "Look at how `loadProductsSuccess` is defined — the failure action follows the same pattern but carries an error payload."

**Step 2** — "What happens to `isLoading` in the state if it's never set to `false`? And why doesn't TypeScript complain about it being missing?"
- Answer: the `as ProductsState` cast silences the type error — this is the intentional bug.

**Step 3** — "The entity adapter has a method that replaces the entire collection at once. It takes the new array and the current state as arguments."
- Hint if still stuck: `productsAdapter.setAll(products, { ...state, isLoading: false })`

**Step 4 (Issue 1)** — "If the user clicks 'Load' 3 times quickly, `mergeMap` fires 3 HTTP requests. Which operator would just ignore clicks while a request is already in flight?"
- Answer: `exhaustMap`

**Step 4 (Issue 2)** — "What happens to the effect Observable if `catchError` is not there and the server returns a 500?"
- Answer: the Observable terminates — NgRx never restarts it, so the effect is dead forever.
- "Why must `catchError` be inside the `exhaustMap` and not outside?"
- Answer: placing it outside would catch errors at the top-level stream, terminating the entire effect.

**Step 5** — "The store exposes a `select` method. The feature selectors are generated automatically by `createFeature` — what do you think `productsFeature.selectAll` gives you?"

### Solution

#### `products.actions.ts`

```typescript
export const loadProductsFailure = createAction(
  '[Products] Load Products Failure',
  props<{ error: string }>()
);
```

#### `products.reducer.ts`

```typescript
// Step 2
export const initialState: ProductsState = productsAdapter.getInitialState({
  isLoading: false
});

// Step 3
on(loadProductsSuccess, (state, { products }) =>
  productsAdapter.setAll(products, { ...state, isLoading: false })
),
on(loadProductsFailure, (state) => ({
  ...state,
  isLoading: false
}))
```

Note: `createFeatureSelector` is imported but unused — `createFeature` generates it automatically via `selectProductsState`. The import is intentionally left to see if the candidate notices.

#### `products.effects.ts`

```typescript
// exhaustMap instead of mergeMap + proper catchError
exhaustMap(() =>
  this.productsService.getProductsWithCategory$().pipe(
    map(products => loadProductsSuccess({ products })),
    catchError(err => of(loadProductsFailure({ error: err.message })))
  )
)
```

#### `product-view.component.ts`

```typescript
products$: Observable<Product[]>;

constructor(private readonly store: Store) {
  this.products$ = this.store.select(productsFeature.selectAll);
}

ngOnInit(): void {
  this.store.dispatch(loadProducts());
}
```

#### `product-view.component.html`

```html
<ul>
  <li *ngFor="let product of (products$ | async)">
    {{ product.name }} — {{ product.price }} $
    <span *ngIf="product.category">({{ product.category }})</span>
  </li>
</ul>
```

### Discussion points
- `mergeMap`: all requests run in parallel. 5 clicks = 5 requests.
- `switchMap`: cancels the in-flight request when a new one arrives. Suited for autocomplete.
- `exhaustMap`: ignores new triggers while a request is in flight. Suited for a "Load" button.
- `concatMap`: queues requests and processes them in order. Suited for sequential mutations.
- Without `catchError`, if the server returns a 5xx, the effect Observable terminates. NgRx never restarts a dead effect: the "Load" button will never work again.
- `async` pipe automatically handles subscribe/unsubscribe. `.subscribe()` in `ngOnInit` requires storing the subscription and calling `unsubscribe()` in `ngOnDestroy`, or using `takeUntilDestroyed()`.

---

## Global discussion questions

**What is the purpose of a store? How would you implement one without NgRx?**
A store centralizes application state to make it predictable, traceable, and shareable across components.
Without NgRx: a `BehaviorSubject` in an injectable service, or `signal` in a service (Angular 17+).
NgRx adds structure (actions/reducers/effects), DevTools, and Entity adapters.

**Difference between Store and ComponentStore?**
`Store` is global, shared across all features, with DevTools and time-travel debugging.
`ComponentStore` is local to a component or feature, no Redux actions, less boilerplate.
Best suited for complex form state, dialogs, or wizards.

**Recommended architecture for a large-scale project?**
Feature-based (by business domain), with lazy loading per route.
Each feature encapsulates its components, services, and NgRx store.
Separate smart components (connected to the store) from dumb/presentational components (pure inputs/outputs).
Monorepo with Nx for large teams.

**Your opinion on front-end testing?**
Unit tests: services, NgRx reducers, effects (high ROI).
Component tests: useful for complex components with logic.
E2E tests: Cypress or Playwright for critical user flows.
Pure presentational dumb components have low ROI for unit testing.
