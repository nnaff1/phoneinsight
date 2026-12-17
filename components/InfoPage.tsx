'use client';

import React from 'react';
import { ArrowLeft, Mail } from 'lucide-react';

export const INFO_SLUGS = ['studio', 'about', 'privacy', 'editorial', 'concierge', 'contact'] as const;

export type InfoSlug = (typeof INFO_SLUGS)[number];

export function isInfoSlug(value: string | null): value is InfoSlug {
  return value !== null && (INFO_SLUGS as readonly string[]).includes(value);
}

interface InfoSection {
  heading: string;
  paragraphs: string[];
}

interface InfoContent {
  eyebrow: string;
  title: string;
  intro: string;
  sections: InfoSection[];
  contactEmail?: string;
}

const CONTENT: Record<InfoSlug, InfoContent> = {
  studio: {
    eyebrow: 'THE STUDIO',
    title: 'A small lab obsessed with the details.',
    intro:
      'TechDB is an independent device studio. We buy, measure, and photograph every phone we publish — no press kits, no marketing decks.',
    sections: [
      {
        heading: 'How we work',
        paragraphs: [
          'Each device is acquired at retail and logged before it is unboxed. Serial numbers, firmware builds, and battery health are recorded so a review can be reproduced months later.',
          'Benchmarks run three times on a cold device, then once more after thirty minutes of sustained load. We publish the sustained number, not the best-case one.',
        ],
      },
      {
        heading: 'What we publish',
        paragraphs: [
          'A full technical breakdown, a photographic record of every finish, and a plain-language verdict about who the device is actually for.',
          'When a device does not earn a place in the collection, we say so and leave it out.',
        ],
      },
    ],
  },
  about: {
    eyebrow: 'ABOUT',
    title: 'Precision specifications, without the noise.',
    intro:
      'We built TechDB because phone spec sheets are either marketing copy or unreadable tables. This is the version we wanted to read.',
    sections: [
      {
        heading: 'The collection',
        paragraphs: [
          'Every entry is a real device we have handled. Flagship releases sit alongside archive pieces and vintage hardware that still deserves a page.',
          'The Edit is our rotating shortlist: the devices we would recommend today, filtered by design house, condition, and budget.',
        ],
      },
      {
        heading: 'Independence',
        paragraphs: [
          'No sponsored placements, no affiliate ranking. Devices are ranked by measured behaviour and editorial judgement only.',
          'Corrections are published on the device page with the date the specification changed.',
        ],
      },
    ],
  },
  privacy: {
    eyebrow: 'PRIVACY PROTOCOL',
    title: 'Your data stays on your device.',
    intro:
      'TechDB is a specification library, not an advertising platform. We collect as little as possible and sell nothing.',
    sections: [
      {
        heading: 'What we store',
        paragraphs: [
          'Your comparison queue and filter selections live in this browser session. They are not sent to a server and disappear when the tab is closed.',
          'We do not use advertising cookies, cross-site trackers, or fingerprinting scripts.',
        ],
      },
      {
        heading: 'What we never do',
        paragraphs: [
          'We never sell, rent, or share visitor data with third parties.',
          'If we ever introduce analytics, it will be aggregate, cookie-free, and documented on this page before it ships.',
        ],
      },
    ],
  },
  editorial: {
    eyebrow: 'EDITORIAL GUIDELINES',
    title: 'How a device earns a page.',
    intro:
      'These are the rules our writers work to. They exist so a recommendation means the same thing every time you read one.',
    sections: [
      {
        heading: 'Inclusion',
        paragraphs: [
          'A device is added when it is either a current flagship, a meaningful category first, or a piece of hardware with lasting relevance.',
          'Rumours, prototypes, and devices we have not physically handled are never listed.',
        ],
      },
      {
        heading: 'Scoring',
        paragraphs: [
          'Scores come from measured display brightness, sustained performance, charge time from 0 to 50%, and camera output in controlled light.',
          'Price is weighted separately: a good device at a bad price is not a recommendation.',
        ],
      },
      {
        heading: 'Corrections',
        paragraphs: [
          'Specification errors are corrected on the device page as soon as they are verified, with the source recorded internally.',
          'Editorial picks are reviewed every quarter and retired when a better device takes the slot.',
        ],
      },
    ],
  },
  concierge: {
    eyebrow: 'CONCIERGE',
    title: 'Tell us what you actually need.',
    intro:
      'Choosing between two devices is usually a question about one or two features, not about the whole spec sheet. Send us the shortlist and we will narrow it.',
    sections: [
      {
        heading: 'What to send',
        paragraphs: [
          'The devices you are considering, your budget, and the two or three things that matter most — battery endurance, camera consistency, size, or long-term software support.',
          'We reply with a recommendation and the measurements behind it, usually within two working days.',
        ],
      },
      {
        heading: 'Before you write',
        paragraphs: [
          'Check the Arena first: many questions are answered by putting the two devices side by side. The comparison tray keeps your picks while you browse.',
        ],
      },
    ],
    contactEmail: 'concierge@techdb.studio',
  },
  contact: {
    eyebrow: 'CONTACT',
    title: 'Reach the studio.',
    intro:
      'Corrections, review requests, and press questions all go to the same inbox and are read by a person.',
    sections: [
      {
        heading: 'Specification corrections',
        paragraphs: [
          'Include the device page, the field that is wrong, and a link to the source. Verified corrections are applied within a day.',
        ],
      },
      {
        heading: 'Review units',
        paragraphs: [
          'We accept retail units only. Devices sent for evaluation are returned or purchased at cost, and coverage is never guaranteed in exchange.',
        ],
      },
    ],
    contactEmail: 'hello@techdb.studio',
  },
};

interface InfoPageProps {
  slug: InfoSlug;
  onBack: () => void;
}

export function InfoPage({ slug, onBack }: InfoPageProps) {
  const content = CONTENT[slug];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 animate-in fade-in duration-300">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 hover:text-black transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Spotlight
      </button>

      <header className="space-y-3">
        <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 font-semibold">
          {content.eyebrow}
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-neutral-950 leading-[1.08]">
          {content.title}
        </h1>
        <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
          {content.intro}
        </p>
      </header>

      <div className="space-y-8 border-t border-neutral-200/80 pt-8">
        {content.sections.map((section) => (
          <section key={section.heading} className="space-y-2">
            <h2 className="text-sm font-black uppercase tracking-tight text-neutral-900">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-sm text-neutral-600 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>

      {content.contactEmail && (
        <div className="bg-white border border-neutral-200/80 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-semibold">
              WRITE TO US
            </div>
            <a
              href={`mailto:${content.contactEmail}`}
              className="text-sm font-semibold text-neutral-900 underline underline-offset-4 hover:text-emerald-600 transition-colors"
            >
              {content.contactEmail}
            </a>
          </div>
          <a
            href={`mailto:${content.contactEmail}`}
            className="inline-flex items-center justify-center gap-2 bg-black hover:bg-neutral-800 text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-all active:scale-95"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Open mail client</span>
          </a>
        </div>
      )}
    </div>
  );
}
