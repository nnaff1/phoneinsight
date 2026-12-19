import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PHONES } from '../../../data/phones';
import { PhoneRoute } from '../../../components/routes/PhoneRoute';
import { SITE_URL } from '../../../lib/site';

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return PHONES.map((phone) => ({ id: phone.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const phone = PHONES.find((p) => p.id === id);
  if (!phone) return { title: 'Device not found' };

  const title = `${phone.name} — Full Specifications`;
  const description = `${phone.name}: ${phone.chipset}, ${phone.displaySize} ${phone.displayType} ${phone.displayRefresh}, ${phone.cameraMainSensor}, ${phone.batteryCapacity} mAh. Full technical breakdown.`;

  const ogImage = `/phones/${phone.id}/og`;

  return {
    title,
    description,
    alternates: { canonical: `/phones/${phone.id}` },
    openGraph: {
      type: 'article',
      title: `${title} · TechDB`,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${phone.name} specifications on TechDB` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} · TechDB`,
      description,
      images: [ogImage],
    },
  };
}

export default async function PhonePage({ params }: Props) {
  const { id } = await params;
  const phone = PHONES.find((p) => p.id === id);
  if (!phone) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: phone.name,
    brand: { '@type': 'Brand', name: phone.brand },
    description: phone.tagline,
    category: 'Smartphone',
    offers: {
      '@type': 'Offer',
      price: phone.price,
      priceCurrency: 'USD',
      url: `${SITE_URL}/phones/${phone.id}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Escape `<` so serialized data can never close the script tag early.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <PhoneRoute phone={phone} />
    </>
  );
}
