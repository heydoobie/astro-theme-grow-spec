import { markSvg } from '../lib/brand';

export async function GET() {
  return new Response(await markSvg(), { headers: { 'Content-Type': 'image/svg+xml' } });
}
