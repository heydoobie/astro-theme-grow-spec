import sharp from 'sharp';
import logo from '../assets/brand/logo.svg?raw';
import { site } from '../site.config';

// Everything that shows the logo reads src/assets/brand/logo.svg: the header, the menu, the age gate, the footer
// (on a dark ground), the favicons, and the Apple touch icon. Swap that one file to rebrand. Keep the mark inside
// <g id="mark"> so the favicons and the reversed footer logo can find it, and keep the ink and paper colors in
// site.config.ts in step.

const { ink, paper, onDark } = site.brand;
const fill = (hex: string) => new RegExp(`fill="${hex}"`, 'gi');
const viewBox = (logo.match(/viewBox="([^"]+)"/)?.[1] ?? '0 0 100 100').split(/[\s,]+/).map(Number);

export const logoSize = { width: viewBox[2], height: viewBox[3] };

function markRange(): [number, number] {
  const start = logo.indexOf('<g id="mark"');
  if (start < 0) throw new Error('src/assets/brand/logo.svg needs its mark wrapped in <g id="mark">');
  const tags = /<g[\s>]|<\/g>/g;
  tags.lastIndex = start + 1;
  let depth = 1;
  let m: RegExpExecArray | null;
  while ((m = tags.exec(logo))) {
    depth += m[0] === '</g>' ? -1 : 1;
    if (depth === 0) return [start, m.index + 4];
  }
  throw new Error('Unclosed <g id="mark"> in src/assets/brand/logo.svg');
}

const [markStart, markEnd] = markRange();
const markGroup = logo.slice(markStart, markEnd);

// The mark as it sits on a dark ground: any color listed in brand.onDark swaps (the Deep Green parts and the stem go paper).
const darkMark = Object.entries(onDark).reduce((s, [from, to]) => s.replace(fill(from), `fill="${to}"`), markGroup);

// The lockup for dark grounds: the name turns paper, and the mark gets its dark-ground colors.
const name = (s: string) => s.replace(fill(ink), `fill="${paper}"`);
export const reversedLogo = name(logo.slice(0, markStart)) + darkMark + name(logo.slice(markEnd));

type Box = { x: number; y: number; w: number; h: number };
let box: Promise<Box> | undefined;

// Finds the mark's bounds by drawing it and trimming the empty space.
function markBounds() {
  box ??= (async () => {
    const scale = 24;
    const [x0, y0, w, h] = viewBox;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${w} ${h}" width="${w * scale}" height="${h * scale}">${markGroup}</svg>`;
    const { info } = await sharp(Buffer.from(svg)).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 1 }).toBuffer({ resolveWithObject: true });
    return { x: x0 - (info.trimOffsetLeft ?? 0) / scale, y: y0 - (info.trimOffsetTop ?? 0) / scale, w: info.width / scale, h: info.height / scale };
  })();
  return box;
}

const r = (n: number) => Math.round(n * 1000) / 1000;

// The mark squared up on a paper tile, so it reads in light and dark browser tabs alike.
export async function markSvg(): Promise<string> {
  const { x, y, w, h } = await markBounds();
  const size = Math.max(w, h) * 1.08;
  const sx = x + w / 2 - size / 2;
  const sy = y + h / 2 - size / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${r(sx)} ${r(sy)} ${r(size)} ${r(size)}"><rect x="${r(sx)}" y="${r(sy)}" width="${r(size)}" height="${r(size)}" fill="${paper}"/>${markGroup}</svg>`;
}

export async function markPng(px: number, { inset = 1 }: { inset?: number } = {}): Promise<Buffer> {
  const svg = Buffer.from(await markSvg());
  const inner = Math.round(px * inset);
  const mark = await sharp(svg, { density: 1200 }).resize(inner, inner).png().toBuffer();
  if (inner === px) return mark;
  return sharp({ create: { width: px, height: px, channels: 3, background: paper } })
    .composite([{ input: mark, gravity: 'center' }])
    .png()
    .toBuffer();
}
