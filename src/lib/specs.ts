import type { CollectionEntry } from 'astro:content';
import type { Props as SpecProps } from '../components/Spec.astro';

type PlantLot = CollectionEntry<'plants'>['data']['lots'][number];
type Lot = CollectionEntry<'lots'>['data'];

// The short kind name on the first chip of a plant card.
const kinds: Record<string, string> = { houseplants: 'Houseplant', starts: 'Start', 'trees-and-shrubs': 'Tree or Shrub' };

// A nursery lot as a spec card: light, water, size, and where it grew.
export function plantSpec(p: PlantLot, section: string): SpecProps {
  return {
    lot: `Lot ${p.lot}`,
    status: p.status,
    statusIcon: p.status === 'Ready Now' ? 'seal-check' : 'clock',
    title: p.name,
    sub: p.botanical,
    chips: [kinds[section] ?? 'Plant', p.pot, p.price],
    rows: [
      { label: 'Light', value: p.light },
      { label: 'Water', value: p.water },
      { label: 'Size', value: p.size },
      { label: 'Grown In', value: p.grown, gap: true },
    ],
    id: `lot-${p.lot}`,
  };
}

// A dispensary lot as a spec card, laid out like a lab sheet, with its lab report link.
export function lotSpec(l: Lot): SpecProps {
  return {
    lot: `Lot ${l.lot}`,
    status: 'Lab Tested',
    title: l.name,
    chips: [l.type, `THC ${l.thc}`, `CBD ${l.cbd}`],
    rows: [
      ...l.terpenes.map((t) => ({ label: t.name, value: t.value })),
      { label: 'Harvested', value: l.harvested, gap: true },
      { label: 'Grown In', value: l.grown },
      { label: 'Weight', value: l.weight },
      { label: 'Price', value: l.price },
    ],
    link: { label: 'View the Lab Report', href: l.coa },
    id: `lot-${l.lot}`,
  };
}
