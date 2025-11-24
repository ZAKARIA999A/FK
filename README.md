# Shoe Shop — Demo

This is a small, responsive static demo for a shoe sales website. It includes a product grid, search, filters, and a persistent cart (stored in `localStorage`). It is designed to be visually appealing and easy to extend.

## Features
- Responsive product grid and product cards
- Search and sort
- Add-to-cart with quantity management
- Cart drawer with checkout mock
- Product data in `data/products.json` (uses external images)

## Run locally
Easy options to run locally:

1) Open directly
- Open `index.html` in a browser (some features like `fetch` for `products.json` may be blocked when opened as a file; the app falls back to embedded data).

2) Quick HTTP server (recommended)
- If you have Python installed, run this from PowerShell in the `shoe-shop` folder:

```powershell
python -m http.server 8080; Start-Process "http://localhost:8080"
```

- Or using Node (if you have `http-server` installed):

```powershell
npx http-server -c-1 -p 8080
```

Then open `http://localhost:8080`.

## Extend
- Add a backend API for dynamic inventory and payments.
- Integrate Stripe or PayPal for real checkout.
- Add user accounts and order history.

If you want, I can:
- Add a simple Express backend with product API and basic order endpoints.
- Integrate Stripe checkout (test mode) or a mock payment flow.
- Improve accessibility, add animations, or prepare deploy pipeline.

Tell me which direction you want next.