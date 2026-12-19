import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '../../../../lib/admin-auth';
import { readPhonesFromDisk, writePhonesToDisk } from '../../../../lib/phone-store';
import { validatePhone } from '../../../../lib/phone-validation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function unauthorized() {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}

export async function GET() {
  if (!(await isAdminAuthenticated())) return unauthorized();

  try {
    const phones = await readPhonesFromDisk();
    return NextResponse.json({ phones }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({ error: 'Could not read the device catalog.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) return unauthorized();

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 });
  }

  const result = validatePhone(payload);
  if (!result.ok) {
    return NextResponse.json({ error: 'Please check the device data.', errors: result.errors }, { status: 400 });
  }

  try {
    const phones = await readPhonesFromDisk();
    if (phones.some((phone) => phone.id === result.phone.id)) {
      return NextResponse.json(
        { error: 'That ID is already used by another device.', errors: { id: 'That ID is already used by another device.' } },
        { status: 409 }
      );
    }

    const next = [...phones, result.phone];
    await writePhonesToDisk(next);
    return NextResponse.json({ phone: result.phone, phones: next }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Could not save the device.' }, { status: 500 });
  }
}
