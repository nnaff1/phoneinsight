import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeftRight, ArrowRight, Home, LayoutGrid } from 'lucide-react';
import { PHONES } from '../data/phones';
import { NotFoundHint } from '../components/NotFoundHint';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page or device you were looking for could not be found on TechDB.',
  robots: { index: false, follow: true },
};

const QUICK_DEVICE_IDS = [
  'galaxy-s24-ultra',
  'iphone-15-pro-max',
  'pixel-8-pro',
  'oneplus-12',
  'sony-xperia-1-vi',
  'galaxy-s24',
];

export default function NotFound() {
  const quickDevices = QUICK_DEVICE_IDS.map((id) => PHONES.find((p) => p.id === id)).filter(
    (phone): phone is NonNullable<typeof phone> => Boolean(phone)
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 page-enter">
      <section className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white">
        <div className="subtle-grid absolute inset-0 pointer-events-none" aria-hidden="true" />

        <div className="relative px-6 sm:px-10 py-12 sm:py-16 flex flex-col items-start gap-6">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 font-semibold">
              Signal lost
            </span>
            <span className="h-px w-10 bg-neutral-200" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold text-emerald-700">404</span>
          </div>

          <div className="space-y-3">
            <p
              className="text-7xl sm:text-8xl font-semibold tracking-[-0.06em] leading-none text-neutral-950 select-none"
              aria-hidden="true"
            >
              4<span className="text-emerald-600">0</span>4
            </p>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.035em] text-neutral-950 leading-[1.12]">
              This page isn&apos;t in the TechDB vault.
            </h1>
            <p className="max-w-xl text-[15px] text-neutral-600 leading-7">
              The link may be outdated, mistyped, or point to a device that was renamed. Head back
              to the Spotlight or browse the catalog to find the specs you need.
            </p>
          </div>

          <NotFoundHint />

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-neutral-950 text-white text-xs font-medium px-4 py-2.5 hover:bg-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
            >
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Spotlight</span>
            </Link>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white text-neutral-900 text-xs font-medium px-4 py-2.5 hover:border-neutral-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Browse Catalog</span>
            </Link>
            <Link
              href="/compare"
              className="inline-flex items-center gap-1.5 text-neutral-600 hover:text-neutral-950 text-xs font-medium px-2 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 rounded-sm"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Open the Arena</span>
            </Link>
          </div>
        </div>
      </section>

      {quickDevices.length > 0 && (
        <section className="mt-8" aria-labelledby="not-found-popular">
          <h2
            id="not-found-popular"
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 font-semibold"
          >
            Popular in the vault
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {quickDevices.map((phone) => (
              <li key={phone.id}>
                <Link
                  href={`/phones/${phone.id}`}
                  className="group inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-xs font-medium text-neutral-700 hover:border-neutral-900 hover:text-neutral-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                >
                  <span>{phone.name}</span>
                  <ArrowRight
                    className="w-3 h-3 text-neutral-400 group-hover:translate-x-0.5 group-hover:text-neutral-900 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
