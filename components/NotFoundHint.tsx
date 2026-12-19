'use client';

import React, { useSyncExternalStore } from 'react';
import { SearchX } from 'lucide-react';

function subscribe() {
  // The pathname for a 404 render does not change in place; nothing to listen to.
  return () => {};
}

function getClientPathname() {
  return window.location.pathname;
}

function getServerPathname() {
  return '';
}

/**
 * Path-aware copy for the 404 page. Reads `location.pathname` through
 * `useSyncExternalStore` so static prerendering and hydration stay in sync.
 */
export function NotFoundHint() {
  const pathname = useSyncExternalStore(subscribe, getClientPathname, getServerPathname);
  if (!pathname) return null;

  const decoded = decodeURIComponent(pathname);
  const deviceMatch = decoded.match(/^\/phones\/([^/]+)\/?$/);
  const infoMatch = decoded.match(/^\/info\/([^/]+)\/?$/);

  let message: string;
  if (deviceMatch) {
    message = `No device with the id "${deviceMatch[1]}" is in the catalog — it may have been renamed since this link was shared.`;
  } else if (infoMatch) {
    message = `There is no studio page called "${infoMatch[1]}".`;
  } else {
    message = `The path "${decoded}" does not match any page on TechDB.`;
  }

  return (
    <div className="inline-flex max-w-full items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-xs text-neutral-600">
      <SearchX className="w-3.5 h-3.5 shrink-0 text-neutral-400" aria-hidden="true" />
      <span className="truncate">{message}</span>
    </div>
  );
}
