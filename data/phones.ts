import rawPhones from './phones.json';
import { Phone } from '../types/phone';

/**
 * Canonical catalog stored as JSON so the admin panel can edit it at runtime.
 * In development Next.js hot-reloads changes; production builds need a rebuild
 * (or a future database-backed data layer) before public pages pick them up.
 */
export const PHONES: Phone[] = rawPhones as Phone[];

export function getPhoneById(id: string): Phone | undefined {
  return PHONES.find(p => p.id === id) || PHONES[0];
}
