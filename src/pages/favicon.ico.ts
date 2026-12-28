import { markPng } from '../lib/brand';

// An .ico file that wraps 16, 32, and 48 pixel PNGs of the mark.
export async function GET() {
  const sizes = [16, 32, 48];
  const pngs = await Promise.all(sizes.map((s) => markPng(s)));
  const head = Buffer.alloc(6 + 16 * sizes.length);
  head.writeUInt16LE(0, 0);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(sizes.length, 4);
  let offset = head.length;
  sizes.forEach((s, i) => {
    const at = 6 + 16 * i;
    head.writeUInt8(s, at);
    head.writeUInt8(s, at + 1);
    head.writeUInt8(0, at + 2);
    head.writeUInt8(0, at + 3);
    head.writeUInt16LE(1, at + 4);
    head.writeUInt16LE(32, at + 6);
    head.writeUInt32LE(pngs[i].length, at + 8);
    head.writeUInt32LE(offset, at + 12);
    offset += pngs[i].length;
  });
  return new Response(new Uint8Array(Buffer.concat([head, ...pngs])), { headers: { 'Content-Type': 'image/x-icon' } });
}
