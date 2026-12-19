'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CompareTray } from './CompareTray';
import { useCompare } from './CompareProvider';
import { useAppNavigate } from './AppNavigation';
import { arenaUrl, resolveComparePair } from '../lib/compare';

type NavTab = 'spotlight' | 'catalog' | 'arena' | 'edit';
type ActiveTab = NavTab | 'detail' | 'info';

const TAB_PATHS: Record<NavTab, string> = {
  spotlight: '/',
  catalog: '/catalog',
  arena: '/compare',
  edit: '/edit',
};

function activeTabFor(pathname: string): ActiveTab {
  if (pathname === '/') return 'spotlight';
  if (pathname.startsWith('/catalog')) return 'catalog';
  if (pathname.startsWith('/compare')) return 'arena';
  if (pathname.startsWith('/edit')) return 'edit';
  if (pathname.startsWith('/phones')) return 'detail';
  return 'info';
}

/** Persistent chrome (navbar, footer, compare tray) shared by every route. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { queue, remove, clear } = useCompare();
  const { push } = useAppNavigate();

  // The admin console is a private workspace: no public navbar, footer, or compare tray.
  if (pathname.startsWith('/admin')) {
    return (
      <div className="min-h-screen text-neutral-900 font-sans selection:bg-emerald-700 selection:text-white">
        {children}
      </div>
    );
  }

  const activeTab = activeTabFor(pathname);

  const handleSelectTab = (tab: NavTab) => push(TAB_PATHS[tab]);

  /** Opens the Arena with queued devices when available, otherwise the current pair. */
  const handleOpenCompare = () => {
    if (queue.length >= 2) {
      push(arenaUrl(queue[0], queue[1]));
      clear();
      return;
    }
    if (queue.length === 1) {
      const [defaultA, defaultB] = resolveComparePair(null, null);
      const partner = queue[0].id === defaultB.id ? defaultA : defaultB;
      push(arenaUrl(queue[0], partner));
      clear();
      return;
    }
    push('/compare');
  };

  return (
    <div className="min-h-screen flex flex-col text-neutral-900 font-sans selection:bg-emerald-700 selection:text-white">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        compareCount={queue.length}
        onOpenCompare={handleOpenCompare}
      />

      <main className={`flex-1 ${queue.length > 0 ? 'pb-32' : ''}`}>{children}</main>

      <Footer />

      {queue.length > 0 && (
        <CompareTray
          phones={queue}
          onRemove={remove}
          onClear={clear}
          onCompare={handleOpenCompare}
        />
      )}
    </div>
  );
}
