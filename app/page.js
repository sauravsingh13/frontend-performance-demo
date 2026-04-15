import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-5 py-12 sm:px-8">
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-medium text-brand">Northline Goods comparison</p>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Two websites can look similar. One still feels slower.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-600">
            Both storefronts use the same layout, products, and visual style. The difference appears when someone starts using the page.
          </p>
          <p className="mt-4 text-sm text-neutral-500">
            Open both and try search, filter, sort, quick view, and cart.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <Link
            href="/store-a"
            className="group rounded-lg border border-line bg-white p-6 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-neutral-300"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-neutral-500">Store A</p>
                <h2 className="mt-2 text-2xl font-semibold">The polished experience</h2>
              </div>
              <span className="rounded-md border border-line px-3 py-2 text-sm text-neutral-600 transition group-hover:border-brand group-hover:text-brand">
                Open
              </span>
            </div>
            <p className="mt-6 max-w-md leading-7 text-neutral-600">
              A premium storefront that looks finished on first glance.
            </p>
          </Link>

          <Link
            href="/store-b"
            className="group rounded-lg border border-line bg-white p-6 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-neutral-300"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-neutral-500">Store B</p>
                <h2 className="mt-2 text-2xl font-semibold">The smoother experience</h2>
              </div>
              <span className="rounded-md border border-line px-3 py-2 text-sm text-neutral-600 transition group-hover:border-brand group-hover:text-brand">
                Open
              </span>
            </div>
            <p className="mt-6 max-w-md leading-7 text-neutral-600">
              The same storefront design with interaction that feels lighter.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}
