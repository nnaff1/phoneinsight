import type { Metadata } from 'next';
import { CompareRoute } from '../../components/routes/CompareRoute';
import { resolveComparePair } from '../../lib/compare';

interface SearchParams {
  a?: string;
  b?: string;
}

type Props = { searchParams: Promise<SearchParams> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { a, b } = await searchParams;
  const [phoneA, phoneB] = resolveComparePair(a, b);
  const title = `${phoneA.name} vs ${phoneB.name}`;
  const description = `Head-to-head specification comparison of ${phoneA.name} and ${phoneB.name}: chipset, display, camera, battery, and charging.`;
  const query = new URLSearchParams({ a: phoneA.id, b: phoneB.id }).toString();

  return {
    title,
    description,
    alternates: { canonical: `/compare?${query}` },
    openGraph: { title: `${title} · TechDB`, description },
    twitter: { card: 'summary_large_image', title: `${title} · TechDB`, description },
  };
}

export default async function ComparePage({ searchParams }: Props) {
  const { a, b } = await searchParams;
  return <CompareRoute a={a} b={b} />;
}
