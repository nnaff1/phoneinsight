import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '../../../../../lib/admin-auth';
import { readPhonesFromDisk, writePhonesToDisk } from '../../../../../lib/phone-store';
import { validatePhone } from '../../../../../lib/phone-validation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function unauthorized() {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, { params }: RouteContext) {
  if (!(await isAdminAuthenticated())) return unauthorized();

  const { id } = await params;

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 });
  }

  if (typeof payload === 'object' && payload !== null && 'id' in payload) {
    const requestedId = (payload as { id?: unknown }).id;
    if (requestedId !== id) {
      return NextResponse.json(
        { error: 'A device ID cannot be changed.', errors: { id: 'A device ID cannot be changed.' } },
        { status: 400 }
      );
    }
  }

  const result = validatePhone(payload);
  if (!result.ok) {
    return NextResponse.json({ error: 'Please check the device data.', errors: result.errors }, { status: 400 });
  }

  try {
    const phones = await readPhonesFromDisk();
    const index = phones.findIndex((phone) => phone.id === id);
    if (index === -1) {
      return NextResponse.json({ error: 'Device not found.' }, { status: 404 });
    }

    const next = [...phones];
    next[index] = result.phone;
    await writePhonesToDisk(next);
    return NextResponse.json({ phone: result.phone, phones: next });
  } catch {
    return NextResponse.json({ error: 'Could not save your changes.' }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  if (!(await isAdminAuthenticated())) return unauthorized();

  const { id } = await params;

  try {
    const phones = await readPhonesFromDisk();
    if (!phones.some((phone) => phone.id === id)) {
      return NextResponse.json({ error: 'Device not found.' }, { status: 404 });
    }
    if (phones.length <= 1) {
      return NextResponse.json({ error: 'The catalog must keep at least one device.' }, { status: 400 });
    }

    const next = phones.filter((phone) => phone.id !== id);
    await writePhonesToDisk(next);
    return NextResponse.json({ phones: next });
  } catch {
    return NextResponse.json({ error: 'Could not delete the device.' }, { status: 500 });
  }
}
