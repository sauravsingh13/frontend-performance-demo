# Northline Goods Storefront Comparison

A small Next.js App Router demo for the article:

**“Why Your Website Feels Slow (Even If Lighthouse Score is 90+)”**

The app contains the same storefront UI in two versions:

- `/store-a` shows a polished storefront that feels delayed during real interaction.
- `/store-b` uses the same layout and product data, but interactions feel immediate.

The pages are designed for a non-technical audience. They look like a real product collection, not a performance dashboard.

## Run Locally

```bash
npm install
npm run dev
```

Then open:

- http://localhost:3000
- http://localhost:3000/store-a
- http://localhost:3000/store-b

## Deploy To Vercel

Push the project to GitHub and import it into Vercel. No backend, database, auth, or environment variables are required.

## What To Record

Open both storefronts and try the same actions:

1. Type in the search field.
2. Change category filters.
3. Toggle premium products.
4. Change the sort dropdown.
5. Open quick view.
6. Open the cart.

The useful proof is simple: both stores look finished, but Store B feels easier to use.
