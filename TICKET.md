# SHOP-101 — Shopping cart

**Type**: Story · **Priority**: High

## Context

Customers can browse our product catalog, but they cannot buy anything yet.
The shopping cart is the first step towards selling online.

## User story

As a customer, I want to put products in a cart and review it,
so that I can see what I am about to buy and how much it will cost.

## Acceptance criteria

- From the catalog, I can add a product to my cart.
- If I add a product that is already in my cart, its quantity goes up. I do not get a second line for the same product.
- I can open my cart from the main menu. The menu shows how many items are in my cart, for example "Cart (3)".
- My cart shows, for each product: its name, its unit price, the quantity and the total for that line.
- I can increase or decrease the quantity of a product, or remove it. Going down to 0 removes it.
- My cart shows the total number of items and the total price.
- When my cart is empty, a message tells me so.
- My cart is still there when I go back to the catalog, then to the cart again.

## Out of scope

Checkout, payment, stock management, customer accounts.
