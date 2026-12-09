# ShopLite – Product Listing & Detail

An Amazon-style product listing app built with React + React Router on top of the [DummyJSON Products API](https://dummyjson.com/docs/products).

Demo: https://product-listing-app-dun.vercel.app/
GitHub: https://github.com/kirtisingh201/product-listing-app

## Features
- **Listing page** – filters on the left, product grid on the right, pagination at the bottom.
- UI follows the provided mockups: dark top bar with product search, light sidebar, 4-column card grid.
- **Filters (combined):** Category checkboxes (fetched from `/products/categories`), Price range (Min/Max), Brand checkboxes (multi-select, derived from fetched products), plus product search from the top bar.
- Every filter updates the list immediately: category and brand on click, price automatically 500 ms after you stop typing (Apply / Enter still work for an instant apply). Every filter change resets pagination to page 1.
- Sidebar "Search..." box narrows the long category/brand option lists; both search boxes have a ✕ clear button.
- **Detail page** (`/product/:id`) – image with pagination through product photos, title, price, rating, brand, category, description, reviews.
- **Back button** returns to the listing with the previous filters and page intact.
- Skeleton loaders for the product grid, filter lists, detail page and first page load; error (with Retry) and empty states.
- **Responsive:** 4 → 3 → 2 column grid; the hamburger smoothly slides the filter sidebar in/out; on screens ≤ 768px it becomes a slide-in drawer (with backdrop, close button and "Show N results"), and the detail page stacks image above info.

## Setup
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```
Requires Node 18+.

## Project structure
```
src/
  api.js                 # all DummyJSON calls, with in-memory request cache
  hooks/useFetch.js      # data fetching with loading/error/retry, ignores stale results
  hooks/useFilters.js    # filter state stored in URL query params
  components/            # Header, Filters, ProductCard, ProductImage, Pagination, Rating, Skeleton, Status
  pages/                 # ProductList, ProductDetail
```

## Architectural decisions
- **URL as the source of truth for filters** (`?category=…&brand=…&min=…&max=…&page=…`). Filters survive refresh, can be shared as links, and are restored automatically on Back – no global store needed.
- **Fetch per category, filter client-side.** DummyJSON supports category and `limit/skip` server-side but has no price or brand filters. Combining server-side pagination with client-side filtering would produce partial or empty pages, so the app fetches the whole category in one request (`limit=0`, with `select` to keep the payload small, ~194 products in total) and applies price/brand filtering and pagination in memory. This keeps combined filtering and page counts correct.
- **Small custom `useFetch` hook** instead of a data library – results from an older category are ignored, so a slow response can't overwrite a newer one.
- **Request cache in `api.js`** – each URL is fetched once and shared (also while in flight), so Back from the detail page doesn't refetch and React StrictMode doesn't cause duplicate calls in development. Failed requests aren't cached, so Retry works.
- **Filter changes use `replace` history entries**, so Back from the listing doesn't step through every filter tweak, while Back from the detail page returns to the exact filtered view.
- **Plain CSS** in one file (`src/index.css`) using CSS variables, Grid/Flexbox and media queries – no UI, icon, data-fetching or state-management libraries.

## Assumptions
- The catalogue is small enough (≈200 items) to load per category in one request.
- Category is single-select (the mockup uses checkboxes; clicking the checked one clears it) so it maps directly to `/products/category/{slug}`.
- Brand options reflect the currently selected category; changing category clears the brand selection.
- Cart / help / account icons in the top bar are visual only (out of scope).
- Products without a brand (e.g. groceries) are only excluded when a brand filter is active.
- Price filters are inclusive.

## Improvements with more time
- Server-side pagination if the catalogue grew large, backed by an API that supports price/brand filters.
- Sort (price/rating) and removable filter chips; working cart/account.
- Full accessibility audit (screen reader and keyboard testing).
- Unit tests for filtering logic and component tests with React Testing Library.
- TypeScript.
