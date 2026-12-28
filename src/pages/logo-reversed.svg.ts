import { reversedLogo } from '../lib/brand';

export function GET() {
  return new Response(reversedLogo, { headers: { 'Content-Type': 'image/svg+xml' } });
}
