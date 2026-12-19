import { promises as fs } from 'node:fs';
import path from 'node:path';
import { Phone } from '../types/phone';

const PHONES_FILE = path.join(process.cwd(), 'data', 'phones.json');

/** Reads the writable catalog file used by the admin panel. */
export async function readPhonesFromDisk(): Promise<Phone[]> {
  const raw = await fs.readFile(PHONES_FILE, 'utf8');
  const parsed = JSON.parse(raw) as unknown;
  if (!Array.isArray(parsed)) {
    throw new Error('data/phones.json must contain an array');
  }
  return parsed as Phone[];
}

/** Persists the catalog. A trailing newline keeps diffs clean for git. */
export async function writePhonesToDisk(phones: Phone[]): Promise<void> {
  await fs.writeFile(PHONES_FILE, `${JSON.stringify(phones, null, 2)}\n`, 'utf8');
}
