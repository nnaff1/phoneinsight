import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { SpotlightRoute } from '../components/routes/SpotlightRoute';

export const metadata: Metadata = {
  title: { absolute: 'TechDB — Precision Mobile Intelligence & Specifications' },
  description:
    'Curated specifications, core architecture, and head-to-head comparison of technical superiority for modern flagship smartphones.',
};

interface SearchParams {
  phone?: string;
  view?: string;
  page?: string;
  a?: string;
  b?: string;
}

/**
 * Spotlight is the home route. It also forwards the legacy single-page query
 * URLs (`?phone=`, `?view=`, `?page=`) to their canonical routes so old shared
 * links keep working.
 */
export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;

  if (sp.phone) redirect(`/phones/${encodeURIComponent(sp.phone)}`);
  if (sp.page) redirect(`/info/${encodeURIComponent(sp.page)}`);
  if (sp.view === 'catalog') redirect('/catalog');
  if (sp.view === 'edit') redirect('/edit');
  if (sp.view === 'arena') {
    const params = new URLSearchParams();
    if (sp.a) params.set('a', sp.a);
    if (sp.b) params.set('b', sp.b);
    const query = params.toString();
    redirect(query ? `/compare?${query}` : '/compare');
  }

  return <SpotlightRoute a={sp.a} b={sp.b} />;
}
