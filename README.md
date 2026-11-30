# LEVIS — Basic E-commerce Website

A simple responsive fashion storefront built with React and Vite.

## Requirements
- Node.js 18+
- npm

## Run the website
1. Extract this ZIP.
2. Open the folder in VS Code.
3. Open the terminal in this folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the localhost URL printed in the terminal.

## Features
- Responsive home page and product collection
- Product search
- Category filters
- Product detail popup
- Add-to-cart
- Increase/decrease cart quantity
- Remove items from cart
- Demo checkout button

## Important
This is frontend-only and uses sample product data in `src/data/products.js`. Cart state is held in React state and resets on page refresh. Checkout does not process payment or create an order. Product photos load from Unsplash and need internet access.

## Main React concepts
- `useState`: stores search text, selected category, cart items and open/closed UI.
- `useMemo`: filters products when search/category changes.
- Props: passes product details and event handlers to child components.
- Components: Header, ProductCard and CartDrawer are reusable UI parts.
