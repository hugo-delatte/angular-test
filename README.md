# Angular Technical Test — Senior Level

## Context

An online shop wants to build a product catalog.
A junior developer laid the groundwork but left several issues to fix
and features to implement.

You are the senior developer taking over the project.
The interviewer plays the role of the junior developer: explain your choices,
discuss with them, and code the fixes together.

**Duration**: 45 minutes
**Format**: 4 levels of increasing difficulty. Go as far as you can.

---

## Getting started

```bash
npm install
npm start
```

The application is available at `http://localhost:4200`.
- `/products` — product catalog (Levels 1, 2, 4)
- `/cart` — shopping cart (Level 3)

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
│       │   │   ├── products.actions.ts   ← Level 4
│       │   │   ├── products.reducer.ts   ← Level 4
│       │   │   └── products.effects.ts   ← Level 4
│       │   ├── product-view.component.ts ← Level 4
│       │   └── product-view.component.html
│       └── cart-view/
│           └── cart-view.component.ts    ← Level 3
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

## Level 3 — Angular Signals (~10-12 min)

**File**: `src/app/views/cart-view/cart-view.component.ts`

The cart component uses Angular Signals.
The structure is in place but the implementations are missing.

**Tasks:**
1. Implement `totalItems` (number of items in the cart).
2. Implement `totalPrice` (sum of all prices).
3. Implement `addToCart(product)`.
4. Implement `removeFromCart(id)`.
5. Bonus: uncomment the `cartLogger` block and explain when it triggers.

---

## Level 4 — NgRx (~10-12 min)

**Files**: `store/products.actions.ts`, `store/products.reducer.ts`,
`store/products.effects.ts`, `product-view.component.ts`

The NgRx store is partially implemented. Several bugs and missing pieces need fixing.

**Tasks:**

*Actions (`products.actions.ts`)*:
1. Add the missing action for the failure case.

*Reducer (`products.reducer.ts`)*:
2. Fix the initialization of `isLoading` in `initialState`.
3. Implement the `loadProductsSuccess` handler.

*Effects (`products.effects.ts`)*:
4. Replace the incorrect flattening operator with the one suited for this use case.
5. Replace the stub `catchError` with proper error handling.

*Component (`product-view.component.ts` + `.html`)*:
6. Inject the store, dispatch the action on init, and select the products.
7. Display the list in the template.
