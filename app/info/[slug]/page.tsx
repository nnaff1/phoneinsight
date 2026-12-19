import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { InfoRoute } from '../../../components/routes/InfoRoute';
import { CONTENT, INFO_SLUGS, isInfoSlug } from '../../../lib/info';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return INFO_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isInfoSlug(slug)) return { title: 'Page not found' };
  const content = CONTENT[slug];
  return {
    title: content.title,
    description: content.intro,
    alternates: { canonical: `/info/${slug}` },
  };
}

export default async function InfoPageRoute({ params }: Props) {
  const { slug } = await params;
  if (!isInfoSlug(slug)) notFound();
  return <InfoRoute slug={slug} />;
}
