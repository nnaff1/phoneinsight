'use client';

import React from 'react';
import { ArrowLeftRight, X } from 'lucide-react';
import { Phone } from '../types/phone';

interface CompareTrayProps {
  phones: Phone[];
  onRemove: (phoneId: string) => void;
  onClear: () => void;
  onCompare: () => void;
}

/**
 * Floating tray that shows devices queued for comparison, so the user can see
 * and adjust their picks before opening the Arena.
 */
export function CompareTray({ phones, onRemove, onClear, onCompare }: CompareTrayProps) {
  const canCompare = phones.length >= 2;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <div
        role="region"
        aria-label="Comparison queue"
        className="pointer-events-auto w-full max-w-2xl rounded-2xl bg-neutral-950 text-white shadow-2xl border border-neutral-800 p-3 sm:p-4 animate-in fade-in slide-in-from-bottom-4 duration-200"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-neutral-400">
            <ArrowLeftRight className="w-3.5 h-3.5 text-emerald-400" />
            <span>Compare queue ({phones.length}/2)</span>
          </div>
          <button
            type="button"
            onClick={onClear}
            className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 hover:text-white transition-colors"
          >
            Clear
          </button>
        </div>

        <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex-1 flex flex-wrap items-center gap-2">
            {phones.map((phone) => (
              <span
                key={phone.id}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/10 pl-3 pr-1.5 py-1 text-xs"
              >
                <span className="max-w-[10rem] truncate">{phone.name}</span>
                <button
                  type="button"
                  onClick={() => onRemove(phone.id)}
                  aria-label={`Remove ${phone.name} from comparison`}
                  className="w-5 h-5 rounded-full hover:bg-white/20 flex items-center justify-center text-neutral-300 hover:text-white transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            {phones.length === 1 && (
              <span className="inline-flex items-center rounded-full border border-dashed border-white/20 px-3 py-1 text-[11px] text-neutral-400">
                Select one more device
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onCompare}
            disabled={!canCompare}
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-white text-neutral-950 text-xs font-semibold px-4 py-2 transition-colors hover:bg-neutral-200 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>Compare</span>
          </button>
        </div>
      </div>
    </div>
  );
}
