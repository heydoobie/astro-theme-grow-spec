import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/images/*.{webp,jpg,png}', { eager: true });

// Looks up an image in src/assets/images by its file name, without the extension.
export function img(name: string): ImageMetadata {
  const hit = Object.entries(files).find(([path]) => path.replace(/^.*\/|\.\w+$/g, '') === name);
  if (!hit) throw new Error(`Missing image: src/assets/images/${name}`);
  return hit[1].default;
}
