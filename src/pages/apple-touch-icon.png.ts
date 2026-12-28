import { markPng } from '../lib/brand';

export async function GET() {
  return new Response(new Uint8Array(await markPng(180, { inset: 0.84 })), { headers: { 'Content-Type': 'image/png' } });
}
