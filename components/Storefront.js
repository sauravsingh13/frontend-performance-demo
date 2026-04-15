"use client";

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { categories, products } from '../lib/products';

const sortLabels = {
  featured: 'Featured',
  'price-asc': 'Price: low to high',
  'price-desc': 'Price: high to low',
  name: 'Name',
};

function blockMainThread(ms) {
  const start = performance.now();
  let checksum = 0;

  while (performance.now() - start < ms) {
    checksum += Math.sqrt(checksum + Math.random());
  }

  return checksum;
}

function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

function getCartCount(cart) {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

export default function Storefront({ variant }) {
  const isMeasured = variant === 'measured';
  const compareHref = isMeasured ? '/store-b' : '/store-a';

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [premiumOnly, setPremiumOnly] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [activeProduct, setActiveProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([
    { product: products[1], quantity: 1 },
  ]);

  const visibleProducts = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();
    let next = products.filter((product) => {
      const matchesSearch = searchTerm
        ? [product.name, product.category, product.tag, product.color].some((value) =>
            value.toLowerCase().includes(searchTerm)
          )
        : true;
      const matchesCategory = category === 'All' || product.category === category;
      const matchesPremium = premiumOnly ? product.premium : true;

      return matchesSearch && matchesCategory && matchesPremium;
    });

    if (sortBy === 'price-asc') {
      next = [...next].sort((a, b) => a.price - b.price);
    }

    if (sortBy === 'price-desc') {
      next = [...next].sort((a, b) => b.price - a.price);
    }

    if (sortBy === 'name') {
      next = [...next].sort((a, b) => a.name.localeCompare(b.name));
    }

    return next;
  }, [category, premiumOnly, search, sortBy]);

  function feelDelay(ms) {
    if (isMeasured) {
      blockMainThread(ms);
    }
  }

  function handleSearchChange(event) {
    const value = event.target.value;
    feelDelay(125);
    setSearch(value);
  }

  function handleCategoryChange(nextCategory) {
    feelDelay(430);
    setCategory(nextCategory);
  }

  function handlePremiumChange() {
    feelDelay(360);
    setPremiumOnly((current) => !current);
  }

  function handleSortChange(event) {
    feelDelay(520);
    setSortBy(event.target.value);
  }

  function handleQuickView(product) {
    feelDelay(620);
    setActiveProduct(product);
  }

  function handleOpenCart() {
    feelDelay(540);
    setCartOpen(true);
  }

  function addToCart(product) {
    feelDelay(310);
    setCart((current) => {
      const existing = current.find((item) => item.product.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { product, quantity: 1 }];
    });
    setCartOpen(true);
  }

  const cartCount = getCartCount(cart);
  const cartTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  return (
    <main className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" className="text-lg font-semibold">
            Northline Goods
          </Link>
          <div className="flex items-center gap-3">
            <Link href={compareHref} className="hidden text-sm text-neutral-500 transition hover:text-brand sm:inline">
              Compare the two experiences
            </Link>
            <button
              type="button"
              onClick={handleOpenCart}
              className="rounded-md border border-line bg-white px-4 py-2 text-sm font-medium transition hover:border-brand hover:text-brand"
            >
              Cart ({cartCount})
            </button>
          </div>
        </nav>
      </header>

      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-12">
          <div>
            <p className="text-sm font-medium text-brand">Spring collection</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
              Everyday pieces for quieter, better routines.
            </h1>
            <p className="mt-5 max-w-xl leading-8 text-neutral-600">
              Thoughtful apparel, home goods, and travel essentials made with clean lines and durable materials.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 text-sm text-neutral-500">
              <span className="rounded-md border border-line px-3 py-2">Free shipping over $100</span>
              <span className="rounded-md border border-line px-3 py-2">Small-batch releases</span>
              <span className="rounded-md border border-line px-3 py-2">30-day returns</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80"
              alt="Clothing display at Northline Goods"
              className="h-72 w-full rounded-lg object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80"
              alt="Warm retail interior with shelves"
              className="mt-10 h-72 w-full rounded-lg object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
        <Link href={compareHref} className="text-sm font-medium text-brand sm:hidden">
          Compare the two experiences
        </Link>

        <div className="mt-4 rounded-lg border border-line bg-white p-4 shadow-soft sm:mt-0">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto_auto] lg:items-end">
            <label className="block">
              <span className="text-sm font-medium text-neutral-700">Search the collection</span>
              <input
                type="search"
                value={search}
                onChange={handleSearchChange}
                placeholder="Try bags, shirt, desk..."
                className="mt-2 h-11 w-full rounded-md border border-line bg-white px-3 text-base outline-none transition focus:border-brand focus:ring-2 focus:ring-blue-100"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-neutral-700">Sort</span>
              <select
                value={sortBy}
                onChange={handleSortChange}
                className="mt-2 h-11 w-full rounded-md border border-line bg-white px-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-blue-100 lg:w-48"
              >
                {Object.entries(sortLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex h-11 items-center gap-3 rounded-md border border-line px-3 text-sm font-medium text-neutral-700">
              <input
                type="checkbox"
                checked={premiumOnly}
                onChange={handlePremiumChange}
                className="h-4 w-4 accent-brand"
              />
              Premium only
            </label>
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleCategoryChange(item)}
                className={`shrink-0 rounded-md border px-3 py-2 text-sm transition ${
                  category === item
                    ? 'border-brand bg-blue-50 text-brand'
                    : 'border-line bg-white text-neutral-600 hover:border-neutral-300'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="text-sm text-neutral-500">
            {visibleProducts.length} products
          </p>
          <p className="text-sm text-neutral-500">
            Curated by Northline Goods
          </p>
        </div>

        {visibleProducts.length === 0 ? (
          <div className="mt-6 rounded-lg border border-dashed border-neutral-300 bg-white p-10 text-center text-neutral-500">
            No pieces match those selections.
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleProducts.map((product) => (
              <article key={product.id} className="rounded-lg border border-line bg-white shadow-soft">
                <button
                  type="button"
                  onClick={() => handleQuickView(product)}
                  className="group block w-full text-left"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-t-lg bg-neutral-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium uppercase text-brand">{product.tag}</p>
                        <h2 className="mt-2 font-semibold">{product.name}</h2>
                      </div>
                      <p className="font-semibold">{formatPrice(product.price)}</p>
                    </div>
                    <p className="mt-2 text-sm text-neutral-500">{product.color}</p>
                  </div>
                </button>
                <div className="flex items-center justify-between gap-3 border-t border-line p-4">
                  <button
                    type="button"
                    onClick={() => handleQuickView(product)}
                    className="text-sm font-medium text-neutral-600 transition hover:text-brand"
                  >
                    Quick view
                  </button>
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="rounded-md bg-ink px-3 py-2 text-sm font-medium text-white transition hover:bg-neutral-700"
                  >
                    Add
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {activeProduct ? (
        <div className="fixed inset-0 z-40 grid place-items-center bg-neutral-950/35 p-4" onClick={() => setActiveProduct(null)}>
          <div
            className="modal-shadow max-h-[92vh] w-full max-w-3xl overflow-auto rounded-lg bg-white"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="grid md:grid-cols-[0.95fr_1.05fr]">
              <img
                src={activeProduct.image}
                alt={activeProduct.name}
                className="h-80 w-full rounded-t-lg object-cover md:h-full md:rounded-l-lg md:rounded-tr-none"
              />
              <div className="p-6">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-medium text-brand">{activeProduct.tag}</p>
                  <button
                    type="button"
                    onClick={() => setActiveProduct(null)}
                    className="rounded-md border border-line px-3 py-2 text-sm text-neutral-500 transition hover:border-neutral-300 hover:text-ink"
                  >
                    Close
                  </button>
                </div>
                <h2 className="mt-5 text-3xl font-semibold">{activeProduct.name}</h2>
                <p className="mt-2 text-xl font-semibold">{formatPrice(activeProduct.price)}</p>
                <p className="mt-4 leading-7 text-neutral-600">{activeProduct.description}</p>
                <div className="mt-6 grid gap-3 text-sm text-neutral-600">
                  <div className="flex justify-between border-b border-line pb-3">
                    <span>Color</span>
                    <span className="font-medium text-ink">{activeProduct.color}</span>
                  </div>
                  <div className="flex justify-between border-b border-line pb-3">
                    <span>Category</span>
                    <span className="font-medium text-ink">{activeProduct.category}</span>
                  </div>
                  <div className="flex justify-between border-b border-line pb-3">
                    <span>Ships</span>
                    <span className="font-medium text-ink">In 2 business days</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(activeProduct)}
                  className="mt-7 w-full rounded-md bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:bg-neutral-700"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {cartOpen ? (
        <div className="fixed inset-0 z-50 bg-neutral-950/25" onClick={() => setCartOpen(false)}>
          <aside
            className="drawer-shadow ml-auto flex h-full w-full max-w-md flex-col bg-white"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line p-5">
              <div>
                <p className="text-sm text-neutral-500">Northline Goods</p>
                <h2 className="text-xl font-semibold">Your cart</h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-md border border-line px-3 py-2 text-sm text-neutral-500 transition hover:border-neutral-300 hover:text-ink"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-auto p-5">
              <div className="grid gap-4">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex gap-4 border-b border-line pb-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-20 w-20 rounded-md object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between gap-3">
                        <h3 className="font-medium">{item.product.name}</h3>
                        <p className="font-medium">{formatPrice(item.product.price * item.quantity)}</p>
                      </div>
                      <p className="mt-1 text-sm text-neutral-500">{item.product.color}</p>
                      <p className="mt-2 text-sm text-neutral-500">Qty {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-line p-5">
              <div className="flex justify-between text-base font-semibold">
                <span>Subtotal</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <p className="mt-2 text-sm text-neutral-500">
                Shipping and taxes are calculated at checkout.
              </p>
              <button
                type="button"
                className="mt-5 w-full rounded-md bg-brand px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Continue to checkout
              </button>
            </div>
          </aside>
        </div>
      ) : null}
    </main>
  );
}
