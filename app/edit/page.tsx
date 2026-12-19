import type { Metadata } from 'next';
import { EditRoute } from '../../components/routes/EditRoute';

export const metadata: Metadata = {
  title: 'The Edit — Curated Flagship Collection',
  description:
    'The TechDB Edit: a rotating shortlist of flagship devices, filtered by design house, curated state, and budget.',
  alternates: { canonical: '/edit' },
};

export default function EditPage() {
  return <EditRoute />;
}
