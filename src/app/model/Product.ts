// LEVEL 1 — TypeScript Model

/**
 * Represents a product in the catalog.
 *
 * TODO (LEVEL 1):
 *   1. Properties `id`, `name` and `price` are optional but should always be present.
 *      Fix this.
 *   2. Make the interface immutable using the appropriate keyword on each property.
 *   3. Explain why `category` can remain optional.
 */
export interface Product {
  id?: number;
  name?: string;
  price?: number;
  category?: string;
}
