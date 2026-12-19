'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useCallback } from 'react';

const LAST_PATH_KEY = 'techdb:last-path';

/** Remembers a path (optionally with its query string) for the in-page Back buttons. */
export function rememberPath(path: string) {
  try {
    sessionStorage.setItem(LAST_PATH_KEY, path);
  } catch {
    // Ignore storage failures.
  }
}

/**
 * Thin wrapper around the App Router for in-app navigation.
 * `push` remembers the previous path so the in-page Back buttons can return
 * to where the user came from, while deep links fall back to a sensible route.
 */
export function useAppNavigate() {
  const router = useRouter();
  const pathname = usePathname();

  const push = useCallback(
    (href: string) => {
      try {
        if (pathname) sessionStorage.setItem(LAST_PATH_KEY, pathname);
      } catch {
        // Ignore storage failures.
      }
      router.push(href);
    },
    [router, pathname]
  );

  const replace = useCallback(
    (href: string) => {
      router.replace(href);
    },
    [router]
  );

  const back = useCallback(
    (fallback: string) => {
      let last: string | null = null;
      try {
        last = sessionStorage.getItem(LAST_PATH_KEY);
      } catch {
        // Ignore storage failures.
      }
      if (last && last !== pathname) {
        router.push(last);
      } else {
        router.replace(fallback);
      }
    },
    [router, pathname]
  );

  return { push, replace, back };
}
