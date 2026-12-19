import { ImageResponse } from 'next/og';
import { PHONES } from '../../../../data/phones';
import { loadOgFonts, renderPhoneOg } from '../../../../lib/og';

export const alt = 'TechDB device specification card';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return PHONES.map((phone) => ({ id: phone.id }));
}

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const phone = PHONES.find((p) => p.id === id);
  if (!phone) {
    return new Response('Device not found', { status: 404 });
  }

  return new ImageResponse(renderPhoneOg(phone), {
    width: size.width,
    height: size.height,
    fonts: await loadOgFonts(),
    headers: {
      'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=604800',
    },
  });
}
