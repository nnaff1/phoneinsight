'use client';

import React from 'react';
import { InfoSlug } from './InfoPage';

interface FooterProps {
  onNavigatePage: (slug: InfoSlug) => void;
}

const FOOTER_LINKS: { slug: InfoSlug; label: string }[] = [
  { slug: 'studio', label: 'The Studio' },
  { slug: 'about', label: 'About' },
  { slug: 'privacy', label: 'Privacy Protocol' },
  { slug: 'editorial', label: 'Editorial Guidelines' },
  { slug: 'concierge', label: 'Concierge' },
  { slug: 'contact', label: 'Contact' },
];

export function Footer({ onNavigatePage }: FooterProps) {
  return (
    <footer className="border-t border-neutral-200/80 bg-white py-12 mt-20 text-xs text-neutral-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-1 text-base font-black tracking-tight text-neutral-900 mb-1">
            TechDB<span className="text-emerald-500">.</span>
          </div>
          <p className="text-neutral-500 text-xs">
            © {new Date().getFullYear()} TechDB. Precision Specifications. Curating the finest in modern mobile technology.
          </p>
        </div>

        <nav aria-label="Studio information" className="flex flex-wrap items-center gap-6 text-neutral-600 font-medium">
          {FOOTER_LINKS.map((link) => (
            <button
              key={link.slug}
              type="button"
              onClick={() => onNavigatePage(link.slug)}
              className="hover:text-black transition-colors"
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
    </footer>
  );
}
