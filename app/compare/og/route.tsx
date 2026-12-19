import { ImageResponse } from 'next/og';
import { resolveComparePair } from '../../../lib/compare';
import { loadOgFonts, renderCompareOg } from '../../../lib/og';

export const alt = 'TechDB Arena head-to-head comparison card';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const [phoneA, phoneB] = resolveComparePair(searchParams.get('a'), searchParams.get('b'));

  return new ImageResponse(renderCompareOg(phoneA, phoneB), {
    width: size.width,
    height: size.height,
    fonts: await loadOgFonts(),
    headers: {
      'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
