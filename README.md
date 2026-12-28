# Grow Spec

A free Astro theme for greenhouses, plant nurseries, and growers who sell on the numbers. Pale paper, deep green, and a pale lime, with a clean grotesk for headings and body and a monospace for lot numbers, chips, and data rows. Every product gets a spec card, the way a seed packet or a lab sheet would set it out.

It ships with two content sets. The general set is Seedlot, a greenhouse and plant nursery with a card for every lot on the benches. The dispensary set is Seedlot as a grow house that sells on lab results, with two shops, a lab report link on every lot, an age gate, a menu embed slot, and a compliance footer. Pick one in a single config file.

- [Live demo (greenhouse and nursery)](https://heydoobie.com/demo/grow-spec/)
- [Live demo (dispensary)](https://heydoobie.com/demo/grow-spec/dispensary/)
- [Theme page](https://heydoobie.com/themes/grow-spec/)

## Features

- Astro 7, static output, and no client framework. The only JavaScript is a few lines for the age gate and a few that work out the "Open today until 6 PM" lines.
- A spec card component for every lot, with a lot number, a status, chips, data rows, and an optional link. The nursery uses it for plants, potting tickets, and delivery zones. The dispensary uses it for lots, with potency, the top three terpenes, the harvest date, and a link to the lab report.
- Open-now lines in the hero, the hours cards, the locations, and the footer that say "Open today until 6 PM" (or when you open next), worked out in the visitor's browser in your shop's time zone, so a static build never goes stale.
- Plants built from one JSON file, with sections and lots. Each lot carries its light, water, size, pot, price, and the house it grew in.
- Dispensary lots built from one JSON file, with a lab report table on the shop page and a `coa` link on every lot.
- Every page has a title, description, canonical URL, Open Graph image, and JSON-LD. The nursery set marks the business as a `GardenStore` with opening hours and coordinates, and the plants page adds an `OfferCatalog` with every lot and price. The dispensary set adds one `Store` per location with opening hours.
- Sitemap, RSS feed, and `robots.txt` out of the box.
- Responsive images through `astro:assets`, with WebP output and sizes set per layout. The home hero also ships AVIF.
- Self-hosted fonts (Space Grotesk and JetBrains Mono from Fontsource, Latin only), so there are no third-party requests.
- One logo file. The header, the favicons, the Apple touch icon, and the reversed footer logo are all generated from it at build time.
- A full-screen frosted mobile menu built on the Popover API, with no JavaScript.
- Nursery pages for home, plants, potting and delivery, about, journal, visit, and 404.
- Dispensary pages for home, shop, deals, locations, learn, about, and 404.
- An age gate (21 and older, with an option to remember for 30 days) and a compliance footer with license number and state warning. Both are switches.

## Quick Start

```sh
npm create astro@latest -- --template heydoobie/astro-theme-grow-spec
cd your-project
npm install
npm run dev
```

Node 22.23.4 or newer is required. The repo pins Node 24 in `.nvmrc`.

To work on the dispensary set, run it with the variant switched on.

```sh
SITE_VARIANT=dispensary npm run dev
```

## Configuration

Everything site-wide lives in `src/site.config.ts`.

| Setting | What it does |
| --- | --- |
| `variant` | `general` or `dispensary`. Set it with `SITE_VARIANT` at build time, or hard-code it. |
| `url` | Your site's address, used for canonical URLs, the sitemap, and Open Graph. `SITE_URL` overrides it. |
| `timeZone` | Your shop's time zone, such as `America/Los_Angeles`. The open-now lines use it to say whether you're open right now. |
| `name`, `titleSuffix`, `description`, `tagline` | Your business name, the text after the bar in page titles, the default meta description, and the line under the logo in the footer. |
| `brand` | The ink and paper colors in your logo, and any mark colors to swap on dark grounds. They make the reversed logo in the footer. |
| `nav`, `cta` | The header links and the header button. |
| `pickup` | The pin link beside the header button. |
| `address`, `corner`, `geo`, `phone`, `email`, `hours`, `openingHours`, `priceRange` | Contact details shown on the site and used in structured data. `openingHours` also drives the open-now lines. |
| `pottingLink`, `deliveryLink` | Where the Book a Potting and Ask About Delivery buttons go. Point them at a booking page and a form, or keep the phone and email. |
| `blog` | The path, name, and back-link text for the journal (nursery) or the learn section (dispensary). |
| `close` | The closing band above the footer on pages that don't set their own. |
| `switches.ageGate` | Shows the 21 and older gate on every page. On by default in the dispensary set. |
| `switches.complianceFooter` | Adds the license number, age note, and state warning to the footer. |
| `menu.embed` | Paste the embed snippet from Dutchie, Dispense, Treez, Sweed, or Jane. While it's empty, the shop page explains how to set it up. |
| `menu.categoryHref` | Where the category tiles link. `{category}` becomes `flower`, `pre-rolls`, and so on. |
| `compliance` | Your license number and the warning text your state requires. |
| `credit` | The small "Theme by Doobie" link in the footer. Set `credit: false` to hide it. |

`BASE_PATH` sets Astro's `base` if you host the site in a subfolder.

## Content

| File or folder | What's in it |
| --- | --- |
| `src/content/plants.json` | Plant sections, each with a note and its lots. Every lot has a lot number, name, botanical name, status, pot, price, light, water, size, and the house it grew in. Add `"featured": true` to the lot the home page hero should show. |
| `src/content/lots.json` | Dispensary lots, each with type, THC, CBD, three terpenes, harvest date, house, weight, price, and `coa`, the link to its lab report. Mark one `"featured": true` for the home page hero. |
| `src/content/journal/` | Nursery journal posts. |
| `src/content/learn/` | Dispensary articles. |
| `src/content/locations.json` | Shop locations with hours, in the order set by `order`. Each one gets its own `Store` schema. |
| `src/content/deals.json` | Daily and everyday deals, shown as spec cards. |
| `src/assets/images/` | Every photo. Swap in your own with the same file names, or point the content at new ones. The dispensary's category tiles use `cat-flower.webp`, `cat-pre-rolls.webp`, and so on. |
| `src/assets/brand/logo.svg` | The logo. Replace it with yours and keep the mark inside a group with `id="mark"`, and the favicons and the reversed footer logo follow. |

Pages for each content set live in `src/routes/general/` and `src/routes/dispensary/`. The variant you pick decides which set gets built.

### Lab Reports

Every lot in `src/content/lots.json` has a `coa` field, and the "View the Lab Report" link on its card and in the shop page table goes there. The theme never makes up a report. In the demo, each `coa` points back to the lab report section of the shop page, and a note there explains how to set them up. Once every lot has its own link, the note goes away.

To add your reports, do one of these for each lot.

1. Save the certificate of analysis as a PDF in `public/coa/`, named for the lot, like `public/coa/lot-1126.pdf`, and set that lot's `coa` to `/coa/lot-1126.pdf`.
2. Or paste the link your lab gives you, such as `https://lab.example.com/reports/1126`, into `coa`.

## Deploying

Run `npm run build` and upload the `dist` folder to any static host, such as Cloudflare Pages, Netlify, Vercel, or GitHub Pages. Set `SITE_URL` to your domain so canonical links and the sitemap point to the right place.

## Credits

- Built by [Doobie](https://heydoobie.com/).
- Fonts are [Space Grotesk](https://fontsource.org/fonts/space-grotesk) and [JetBrains Mono](https://fontsource.org/fonts/jetbrains-mono), both under the SIL Open Font License.
- Icons are from [Phosphor](https://phosphoricons.com/), under the MIT License.
- Every photo was made for this theme and is released under [CC0](https://creativecommons.org/publicdomain/zero/1.0/), so you can use them anywhere without credit.
- The demo businesses, addresses, phone numbers, and lab numbers are made up.

## License

MIT. See [LICENSE](LICENSE).
