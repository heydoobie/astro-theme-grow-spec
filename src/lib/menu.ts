import { dispensarySite } from '../site.config';

// The category tiles on the dispensary home page. Each one has a matching photo in src/assets/images (cat-flower.webp
// and so on), all shot on the same pale paper in the same light so they read as a set.
export const categories = [
  { slug: 'flower', name: 'Flower', line: 'By the eighth, quarter, and ounce.', alt: 'A small glass jar of cured flower with its white lid off and two loose buds beside it on pale gray-green paper' },
  { slug: 'pre-rolls', name: 'Pre-Rolls', line: 'Singles and packs.', alt: 'Three pre-rolls in plain white paper lying side by side on pale gray-green paper in soft window light' },
  { slug: 'vapes', name: 'Vapes', line: 'Cartridges and all-in-one devices.', alt: 'A glass cartridge of golden oil beside a slim white battery on pale gray-green paper' },
  { slug: 'edibles', name: 'Edibles', line: 'Chocolate, baked goods, and drinks.', alt: 'A dark chocolate bar in a white wrapper with two squares broken off, beside a small glass bottle of amber drink on pale gray-green paper' },
  { slug: 'concentrates', name: 'Concentrates', line: 'Rosin, live resin, and hash.', alt: 'An open glass jar of golden rosin with its white lid and a steel tool on pale gray-green paper' },
  { slug: 'tinctures', name: 'Tinctures and Topicals', line: 'Drops, balms, and lotions.', alt: 'Two amber dropper bottles and an open tin of pale balm with a deep green lid on pale gray-green paper' },
];

export function categoryHref(slug: string): string {
  return dispensarySite.menu.categoryHref.replace('{category}', slug);
}
