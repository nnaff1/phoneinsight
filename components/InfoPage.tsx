'use client';

import React from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import { InfoSlug, CONTENT } from '../lib/info';

interface InfoPageProps {
  slug: InfoSlug;
  onBack: () => void;
}

export function InfoPage({ slug, onBack }: InfoPageProps) {
  const content = CONTENT[slug];

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10 page-enter">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-[13px] font-medium text-neutral-500 hover:text-neutral-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 rounded-sm"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        Back to Spotlight
      </button>

      <header className="space-y-4">
        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
          {content.eyebrow}
        </span>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.035em] text-neutral-950 leading-[1.1]">
          {content.title}
        </h1>
        <p className="text-[15px] text-neutral-600 leading-7">
          {content.intro}
        </p>
      </header>

      <div className="space-y-9 border-t border-neutral-200 pt-9">
        {content.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-900">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-[15px] text-neutral-600 leading-7">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>

      {content.contactEmail && (
        <div className="bg-white border border-neutral-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500 font-semibold">
              Write to us
            </div>
            <a
              href={`mailto:${content.contactEmail}`}
              className="mt-1 inline-block text-sm font-medium text-neutral-900 underline underline-offset-4 decoration-neutral-300 hover:decoration-neutral-900 transition-colors"
            >
              {content.contactEmail}
            </a>
          </div>
          <a
            href={`mailto:${content.contactEmail}`}
            className="inline-flex items-center justify-center gap-2 bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-medium px-4 py-2.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Open mail client</span>
          </a>
        </div>
      )}
    </div>
  );
}
