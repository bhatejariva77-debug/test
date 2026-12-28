# Furniro

A furniture store front end built with React and Vite. Visitors can browse products, view product details, and keep a cart and wishlist in their browser.

There is no backend: product data is a local file, and there is no checkout or payment.

## Features

- Product listing with prices, discounts and a share button
- Product details page with image gallery, color and quantity selection, specifications and related products
- Cart with quantity controls, item removal and order total
- Wishlist, with live cart and wishlist counts in the navbar
- Product search from the navbar
- Placeholder screen when the internet connection drops

The cart and wishlist are saved in `localStorage`, so they survive a page refresh but stay on that browser.

## Tech stack

- [React 19](https://react.dev/)
- [React Router 7](https://reactrouter.com/)
- [Vite 8](https://vite.dev/)
- [Oxlint](https://oxc.rs/) for linting

## Getting started

You need Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/bhatejariva77-debug/test.git
cd test
npm install
npm run dev
```

Then open the URL shown in the terminal (by default http://localhost:5173).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run Oxlint |

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/product/:id` | Product details |
| `/cart` | Cart |
| `/wishlist` | Wishlist |
| `/about` | About |
| `/contact` | Contact |

## Project structure

```text
src/
├── App.jsx        Routes, plus the Home, About and Contact pages
├── main.jsx       Entry point
├── Data/          Product data
├── components/    Navbar, Hero, Products, Footer and other sections
├── pages/         ProductDetails, Cart and Wishlist
└── utils/         Cart helpers (localStorage)
```

To add or edit products, change `src/Data/ProductData.jsx`. Give each product a unique `id`, because it is used in the product URL.

## Deployment

The project deploys to Vercel as a Vite app (build command `npm run build`, output directory `dist`). `vercel.json` sends every route to `index.html`, so pages like `/cart` still work when refreshed or opened directly.

Vercel builds on Linux, where file names are case-sensitive. Import paths must match the real names exactly: `../Data/ProductData` works, `../data/ProductData` fails the build.
