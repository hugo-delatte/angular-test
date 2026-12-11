# Angular Technical Test — Senior Level

## Context

An online shop wants to build a product catalog.
A junior developer laid the groundwork but left several issues to fix
and features to implement.

You are the senior developer taking over the project.
The interviewer plays the role of the junior developer: explain your choices,
discuss with them, and code the fixes together.

**Duration**: 1 hour
**Format**: 3 levels without AI (the product catalog), then a short discussion about AI usage,
then a feature to build with AI (the cart), starting from `TICKET.md`.

---

## Getting started

```bash
npm install
npm start
```

The application is available at `http://localhost:4200`.
- `/products` — product catalog (Levels 1, 2, 3)

---

## Project structure

```
src/
├── app/
│   ├── model/
│   │   └── Product.ts                    ← Level 1
│   └── views/
│       ├── product-view/
│       │   ├── services/
│       │   │   └── products.service.ts   ← Level 2
│       │   ├── store/
│       │   │   └── products.store.ts     ← Level 3
│       │   ├── product-view.component.ts
│       │   └── product-view.component.html
└── assets/
    └── data/
        ├── products.json
        └── categories.json
```

---

## Level 1 — TypeScript Model (~5-8 min)

**File**: `src/app/model/Product.ts`

The junior developer created the `Product` interface but made all properties
optional, including ones that should always be present.

**Tasks:**
1. Make `id`, `name` and `price` required.
2. Make the interface immutable using the appropriate keyword.
3. Explain why `category` can remain optional.

---

## Level 2 — Service & RxJS (~12-15 min)

**File**: `src/app/views/product-view/services/products.service.ts`

The service has several issues to fix and two methods to implement.

**Tasks:**
1. Fix the visibility and modifier of `http`.
2. Fix the return type of `getProducts()`.
3. Fix the return type of `getCategories()`.
4. Implement `getProductsWithCategory$()`: run both HTTP calls in parallel
   and enrich each product with its category.
5. Implement `getExpensiveProducts$()`: return only products
   whose price is greater than 20.

---

## Level 3 — NgRx SignalStore (~10-12 min)

**File**: `src/app/views/product-view/store/products.store.ts`

The product list page is already wired to a SignalStore, but the store is
incomplete and contains bugs. The list stays empty until they are fixed.

**Tasks:**
1. Add an `error` slice to the state and reset it when a load starts.
2. Add a computed `productsCount` with `withComputed`.
3. Implement the success handler: store the products and stop the loading.
4. Replace the stub `catchError` with proper error handling (`tapResponse`).
5. Explain what `patchState` does and why the state is read-only from the component.

---

## AI part (~20 min)

Short discussion about how you use AI, then implement the feature described in
`TICKET.md` with the AI tool of your choice. Share your screen and keep your
conversation history.
