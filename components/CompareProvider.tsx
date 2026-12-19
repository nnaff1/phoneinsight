'use client';

import React, { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from 'react';
import { PHONES } from '../data/phones';
import { Phone } from '../types/phone';

const STORAGE_KEY = 'techdb:compare-queue';
const CHANGE_EVENT = 'techdb:comparequeuechange';
const EMPTY = '[]';

function readStoredIds(): string {
  try {
    return sessionStorage.getItem(STORAGE_KEY) ?? EMPTY;
  } catch {
    return EMPTY;
  }
}

function getServerSnapshot(): string {
  return EMPTY;
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

function parseIds(raw: string): string[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function writeIds(ids: string[]) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Storage can be unavailable (private mode); keep the in-memory event flow working.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

interface CompareContextValue {
  queue: Phone[];
  ids: string[];
  toggle: (phone: Phone) => void;
  remove: (phoneId: string) => void;
  clear: () => void;
}

const CompareContext = createContext<CompareContextValue | null>(null);

/**
 * Owns the comparison queue for the whole app so it survives route changes
 * and page refreshes (sessionStorage is the source of truth).
 */
export function CompareProvider({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(subscribe, readStoredIds, getServerSnapshot);

  const ids = useMemo(() => {
    const known = parseIds(raw).filter((id) => PHONES.some((phone) => phone.id === id));
    return Array.from(new Set(known)).slice(0, 2);
  }, [raw]);

  const queue = useMemo(
    () =>
      ids
        .map((id) => PHONES.find((phone) => phone.id === id))
        .filter((phone): phone is Phone => Boolean(phone)),
    [ids]
  );

  const toggle = useCallback((phone: Phone) => {
    const current = parseIds(readStoredIds()).filter((id) => PHONES.some((p) => p.id === id));
    if (current.includes(phone.id)) {
      writeIds(current.filter((id) => id !== phone.id));
      return;
    }
    // Queue is full: drop the oldest pick and keep the newest selection.
    const next = current.length >= 2 ? [current[1], phone.id] : [...current, phone.id];
    writeIds(Array.from(new Set(next)).slice(0, 2));
  }, []);

  const remove = useCallback((phoneId: string) => {
    writeIds(parseIds(readStoredIds()).filter((id) => id !== phoneId));
  }, []);

  const clear = useCallback(() => writeIds([]), []);

  const value = useMemo<CompareContextValue>(
    () => ({ queue, ids, toggle, remove, clear }),
    [queue, ids, toggle, remove, clear]
  );

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare(): CompareContextValue {
  const context = useContext(CompareContext);
  if (!context) throw new Error('useCompare must be used inside <CompareProvider>');
  return context;
}
