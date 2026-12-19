import React from 'react';
import Link from 'next/link';
import { InfoSlug } from '../lib/info';

const FOOTER_LINKS: { slug: InfoSlug; label: string }[] = [
  { slug: 'studio', label: 'The Studio' },
  { slug: 'about', label: 'About' },
  { slug: 'privacy', label: 'Privacy Protocol' },
  { slug: 'editorial', label: 'Editorial Guidelines' },
  { slug: 'concierge', label: 'Concierge' },
  { slug: 'contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-neutral-200/90 bg-white/60 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <Link
            href="/"
            className="inline-flex items-baseline text-lg font-semibold tracking-[-0.03em] text-neutral-950"
          >
            TechDB<span className="text-emerald-600">.</span>
          </Link>
          <p className="mt-2 text-[13px] leading-relaxed text-neutral-500">
            Independent smartphone specifications and head-to-head comparisons.
          </p>
        </div>

        <nav aria-label="Studio information" className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-[13px] sm:flex sm:flex-wrap sm:items-center sm:gap-x-6">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.slug}
              href={`/info/${link.slug}`}
              className="text-neutral-500 hover:text-neutral-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 rounded-sm"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="border-t border-neutral-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.12em] text-neutral-400">
          <span>© {new Date().getFullYear()} TechDB. Reference data, not a storefront.</span>
          <span>USD reference pricing</span>
        </div>
      </div>
    </footer>
  );
}
