import type { Metadata } from 'next';
import { CatalogRoute } from '../../components/routes/CatalogRoute';

export const metadata: Metadata = {
  title: 'Smartphone Catalog',
  description:
    'Browse the full TechDB collection of flagship smartphones. Filter by brand, price range, and RAM, then inspect full specifications.',
  alternates: { canonical: '/catalog' },
};

export default function CatalogPage() {
  return <CatalogRoute />;
}
