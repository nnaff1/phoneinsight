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
  const description = `Head-to-head comparison of ${phoneA.name} and ${phoneB.name}, with a weighted verdict across display, camera, battery, memory, build, and software support.`;
  const query = new URLSearchParams({ a: phoneA.id, b: phoneB.id }).toString();
  const ogImage = `/compare/og?${query}`;
  const ogAlt = `${phoneA.name} vs ${phoneB.name} head-to-head comparison on TechDB`;

  return {
    title,
    description,
    alternates: { canonical: `/compare?${query}` },
    openGraph: {
      title: `${title} · TechDB`,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: ogAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} · TechDB`,
      description,
      images: [ogImage],
    },
  };
}

export default async function ComparePage({ searchParams }: Props) {
  const { a, b } = await searchParams;
  return <CompareRoute a={a} b={b} />;
}
