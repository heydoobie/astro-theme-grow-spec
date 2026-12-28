import { site } from '../site.config';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

// Prefixes a site path with the base path, so links work when the site lives in a subfolder.
export function href(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return base + path;
}

export function absolute(path: string): string {
  return new URL(href(path), site.url).href;
}

export function mapLink(lat: number, lng: number): string {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}

export function telLink(phone: string): string {
  return `tel:+1${phone.replace(/\D/g, '')}`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString(site.locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
