// Every site-wide setting lives here. Pick a content set with `variant`, or set SITE_VARIANT when you build.
// SITE_URL and BASE_PATH override `url` and the base path, which is handy for hosting a demo in a subfolder.

export type Variant = 'general' | 'dispensary';
export type Link = { label: string; href: string };
export type Hours = { days: string; hours: string };
export type Day = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
export type OpeningHours = { dayOfWeek: Day[]; opens: string; closes: string };

const variant: Variant = process.env.SITE_VARIANT === 'dispensary' ? 'dispensary' : 'general';

const shared = {
  url: process.env.SITE_URL || 'https://example.com',
  locale: 'en-US',
  // Your time zone. The "Open today until 6 PM" lines on the site use it to say whether you're open right now.
  timeZone: 'America/Los_Angeles',
  // The logo lives in src/assets/brand/logo.svg. `ink` is the name's color and `paper` the page's. On dark grounds the
  // name turns paper, and any mark color listed in `onDark` swaps (the Deep Green parts and the Ink stem go paper, the
  // Sage leaf goes Pale Lime). Change them if your logo uses different colors.
  brand: {
    ink: '#173d32',
    paper: '#f2f3ec',
    onDark: { '#173d32': '#f2f3ec', '#8d996b': '#eaec90', '#111111': '#f2f3ec' } as Record<string, string>,
  },
  // The footer credit. Set `credit: false` to hide it.
  credit: { label: 'Theme by Doobie', href: 'https://heydoobie.com/themes/grow-spec/' } as
    | { label: string; href: string }
    | false,
  social: [{ label: 'Instagram', href: 'https://instagram.com/' }] as Link[],
};

const general = {
  ...shared,
  variant: 'general' as const,
  name: 'Seedlot',
  titleSuffix: 'Seedlot',
  description:
    'Seedlot is a greenhouse and plant nursery on Mill Road in Alder Grove. Houseplants, vegetable and herb starts, and trees and shrubs, each lot with a card for its light, water, size, and where it grew.',
  tagline: 'A greenhouse and plant nursery on Mill Road, with a spec card on every lot.',
  nav: [
    { label: 'Plants', href: '/plants/' },
    { label: 'Potting and Delivery', href: '/potting/' },
    { label: 'About', href: '/about/' },
    { label: 'Journal', href: '/journal/' },
    { label: 'Visit', href: '/visit/' },
  ] as Link[],
  cta: { label: 'See the Plants', href: '/plants/' } as Link,
  // The link with the pin beside the header button.
  pickup: { label: 'Mill Road, Alder Grove', href: '/visit/' } as Link,
  address: { street: '2200 Mill Road', city: 'Alder Grove', region: 'OR', postalCode: '97350', country: 'US' },
  corner: 'On Mill Road, a mile south of the river bridge',
  geo: { lat: 44.9312, lng: -123.1094 },
  phone: '(503) 555-0142',
  email: 'hello@example.com',
  hours: [
    { days: 'Monday to Saturday', hours: '9 AM to 6 PM' },
    { days: 'Sunday', hours: '10 AM to 5 PM' },
  ] as Hours[],
  // The same hours for search engines and the "Open today" lines. Times are 24-hour.
  openingHours: [
    { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    { dayOfWeek: ['Sunday'], opens: '10:00', closes: '17:00' },
  ] as OpeningHours[],
  priceRange: '$$',
  // Where the potting and delivery buttons go. A booking page or a form link works too.
  pottingLink: 'tel:+15035550142',
  deliveryLink: 'mailto:hello@example.com?subject=Delivery',
  blog: { path: '/journal/', name: 'Journal', back: 'All Journal Posts' },
  // The closing band shown above the footer when a page doesn't set its own.
  close: {
    title: 'Come Walk the Benches',
    text: 'Every lot has its card, and somebody who grew it is usually close by. Open every day on Mill Road.',
    primary: { label: 'See the Plants', href: '/plants/' } as Link,
    secondary: { label: 'Plan a Visit', href: '/visit/' } as Link,
  },
  switches: { ageGate: false, complianceFooter: false },
};

const dispensary = {
  ...shared,
  variant: 'dispensary' as const,
  name: 'Seedlot',
  titleSuffix: 'Seedlot',
  description:
    'Seedlot is a grow house that sells what it grows, with a shop at the greenhouses on Mill Road and one on Main Street in Alder Grove. Every lot is tested by a state-licensed lab, and every lot has its lab report.',
  tagline: 'A grow house that sells on lab results, at the greenhouses and on Main Street.',
  nav: [
    { label: 'Shop', href: '/shop/' },
    { label: 'Deals', href: '/deals/' },
    { label: 'Locations', href: '/locations/' },
    { label: 'Learn', href: '/learn/' },
    { label: 'About', href: '/about/' },
  ] as Link[],
  cta: { label: 'Shop the Menu', href: '/shop/' } as Link,
  pickup: { label: 'Pickup at Main Street', href: '/locations/' } as Link,
  address: { street: '418 Main Street', city: 'Alder Grove', region: 'OR', postalCode: '97350', country: 'US' },
  corner: 'At the corner of Main and Third',
  geo: { lat: 44.9405, lng: -123.1021 },
  phone: '(503) 555-0186',
  email: 'hello@example.com',
  hours: [
    { days: 'Monday to Saturday', hours: '9 AM to 9 PM' },
    { days: 'Sunday', hours: '10 AM to 6 PM' },
  ] as Hours[],
  // The Main Street shop's hours, for the "Open today" lines. Each shop's own hours live in src/content/locations.json.
  openingHours: [
    { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '21:00' },
    { dayOfWeek: ['Sunday'], opens: '10:00', closes: '18:00' },
  ] as OpeningHours[],
  priceRange: '$$',
  blog: { path: '/learn/', name: 'Learn', back: 'All Guides' },
  close: {
    title: 'Order Ahead for Pickup',
    text: 'Browse the menu, pick a shop and a time, and skip the line. Bring a valid ID that shows you’re 21 or older.',
    primary: { label: 'Shop the Menu', href: '/shop/' } as Link,
    secondary: { label: 'Find a Store', href: '/locations/' } as Link,
  },
  switches: { ageGate: true, complianceFooter: true },
  // Paste the embed snippet from Dutchie, Dispense, Treez, Sweed, or Jane here. Leave it empty to show the setup note.
  menu: {
    embed: '',
    // Category tiles link here. {category} becomes flower, pre-rolls, and so on. Match it to your provider's links.
    categoryHref: '/shop/?category={category}',
  },
  compliance: {
    license: 'License No. 000-0000000000',
    note: 'For adults 21 and older. Bring a valid government ID.',
    warning:
      'Cannabis products are for use only by adults 21 and older. Keep out of reach of children and pets. Do not drive or operate machinery while using cannabis. Consumption may impair concentration, coordination, and judgment.',
  },
};

export const site = variant === 'dispensary' ? dispensary : general;
export type Site = typeof general | typeof dispensary;
export { general as generalSite, dispensary as dispensarySite };
