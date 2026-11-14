# Bhandara Restaurant — website

A premium, bilingual (English / Marathi) website for **Bhandara Restaurant (Pure
Veg)** in Hinjawadi Phase 1, Pune — built with **Next.js 16 (App Router)** and
plain JavaScript + custom CSS. No UI framework, no Tailwind, no TypeScript.

Highlights:

- Dark emerald + saffron design system, glass panels, scroll reveals, gallery
  lightbox, mobile action bar — responsive from 320 px with no horizontal scroll.
- Live **Open / Closed** badge calculated in `Asia/Kolkata`.
- **AI thali concierge** and **smart menu search**, both grounded in the site's
  own menu data. They never invent prices, links or hours.
- Restaurant JSON-LD, Open Graph/Twitter tags, `sitemap.xml` and `robots.txt`.
- Accessibility: WCAG AA target, keyboard-operable tabs/dialogs, visible focus,
  reduced-motion support.

---

## Run locally

```bash
npm install
npm run dev        # http://localhost:4173
```

Production check:

```bash
npm run build
npm start          # http://localhost:4173
```

> Use `npm.cmd` on Windows PowerShell if script execution policy blocks
> `npm.ps1`.

### AI configuration

The concierge works **without any key** using the deterministic on-site engine in
`lib/ai-engine.js`. To enable the hosted model, create `.env.local`:

```bash
OPENAI_API_KEY=sk-...
# optional, defaults to gpt-4o-mini
OPENAI_MODEL=gpt-4o-mini
```

How it behaves:

| Situation | Behaviour |
| --- | --- |
| `OPENAI_API_KEY` set, route reachable | `/api/ai` calls OpenAI with a menu-only system prompt |
| No key, or OpenAI/API error | `/api/ai` returns the local engine's answer (same shape) |
| Static hosting without server functions | Client falls back to `lib/ai-engine.js` in the browser |

Both answers are built from `lib/data.js`; the model is instructed not to invent
prices, hours, or links. Remaining uncertainty (prices, sample dishes) is stated
explicitly in the reply.

---

## Project structure

```
app/
  layout.js              Fonts (Fraunces, Mukta, Yatra One), metadata, OG/Twitter
  page.js                Restaurant JSON-LD + <Site />
  globals.css            Full design system and responsive rules
  sitemap.js             /sitemap.xml (uses lib/data.js → seo.siteUrl)
  robots.js              /robots.txt
  api/ai/route.js        OpenAI proxy + local-engine fallback ("chat" / "search")
components/
  Site.jsx               Page composition
  LanguageProvider.jsx   EN/MR state, localStorage ("bhandara.lang") in try/catch
  Header.jsx             Sticky header, mobile nav, language toggle, live badge
  Hero.jsx               Hero + facts strip
  PlateArt.jsx           Hand-built SVG thali illustration
  Ticker.jsx             Decorative dish marquee (aria-hidden)
  MenuSection.jsx        Smart search, accessible tabs, sample/confirmed dishes
  Story.jsx              About section
  Reviews.jsx            Rating cards + three clearly-labelled sample reviews
  Gallery.jsx            Gallery + accessible lightbox (focus trap/restore)
  Visit.jsx              Address, hours table, map embed, directions
  OrderSection.jsx       Zomato / Swiggy / District (placeholder links)
  Footer.jsx             Sitemap, contact, socials
  MobileBar.jsx          Call / WhatsApp / directions action bar
  AiConcierge.jsx        AI drawer, quick prompts, local fallback
  OpenBadge.jsx          Live status (refreshes every minute)
  Reveal.jsx             IntersectionObserver reveal wrapper
  Icons.jsx              Inline stroke icons (no icon library)
lib/
  data.js                SINGLE SOURCE OF TRUTH for all content and facts
  hours.js               Asia/Kolkata opening-hours calculation
  ai-engine.js           Menu search + deterministic grounded answers
public/images/           Illustrated placeholders, favicon, OG image
```

---

## Editing the site

Almost everything lives in **`lib/data.js`**. Comments marked `TODO` /
`TODO-VERIFY` identify facts that still need the owner's confirmation.

### Business facts and contact

- `business` — name, pure-veg status, opening date, price range, ratings.
- `contact.phone` — used by every `tel:` link and call button.
- `contact.whatsapp.number` — digits only, international format (currently
  assumed to be the same as the phone number, `verified: false`).
- `location` — address lines, map embed URL, directions target.
- `hours` — opening/closing times and the display table. The live badge is
  calculated from `opens`/`closes` in `Asia/Kolkata`.

### Menu and prices

`menu.categories` holds eight categories. Each dish has `name`, `desc` (EN + MR),
`price` and `sample`.

- Real dishes from the brief: **Poha, Vada Pav, Mini Thali, Sev Bhaji, Masala Tea,
  Full Thali** — `sample: false`.
- Every other dish is a **sample placeholder** (`sample: true`) and is visibly
  marked with `*` and a “Sample item” pill.
- Prices are `null` and render as `₹ —`. Set a number (e.g. `180`) once confirmed.
- The “Sample menu, replace with real menu” note is always visible while samples
  remain.

### Reviews

`reviews` contains three **sample placeholders** with invented first names. They
are labelled `sample: true` and marked on the page. Replace them with genuine,
permission-checked quotes (first names only), then set `sample: false` and update
the visible note.

### Ordering and social links

`ordering` (Zomato, Swiggy, District) and `socials` (Instagram, Facebook) point at
platform homepages with `placeholder: true`. Replace them with official
restaurant URLs and set `placeholder: false`.

### Both languages

Interface copy is in `copy.en` and `copy.mr`. Menu, gallery alt text, reviews and
hours also carry `en`/`mr` values. If you edit one language, update the other.
The chosen language is stored in `localStorage` inside `try/catch` and falls back
to English.

### SEO

`layout.js` builds title, description, canonical, Open Graph and Twitter tags
from `data.seo`. Set **`seo.siteUrl`** to the live domain before launch;
`sitemap.xml`, `robots.txt` and canonical URLs all follow it. The Restaurant
JSON-LD (opening hours, address, phone, rating, menu) is generated in `page.js`
from the same data file.

---

## Replacing the placeholder images

The gallery and social image are **illustrations**, not photographs.

1. Export web-sized photos (JPG/WebP, roughly 1200–1600 px on the long edge).
2. Put them in `public/images/`.
3. Update `gallery` in `lib/data.js`: `src` (without a leading `/`, e.g.
   `images/plate.jpg`), `width`, `height`, and descriptive `alt` in both
   languages.
4. Replace `public/images/og-image.png` (1200×630) and
   `public/images/apple-touch-icon.png` (180×180).
5. Keep real `width`/`height` values to avoid layout shift.

Do not describe the illustrations as real photographs.

---

## Deploy

### Vercel (recommended — supports `/api/ai`)

- Import the repository; the Next.js preset is detected automatically.
- Add `OPENAI_API_KEY` / `OPENAI_MODEL` under Project → Settings → Environment
  Variables.
- Add the domain under Domains, then set `seo.siteUrl` and redeploy.

### Netlify

- Use the official Next.js runtime (`@netlify/plugin-nextjs`); build command
  `npm run build`. API routes work as serverless functions.

### GitHub Pages / any static host

- `next build` with `output: "export"` produces `out/`, but **serverless API
  routes do not exist** on static hosting.
- In that mode the AI concierge and menu search fall back to the bundled
  `lib/ai-engine.js` in the browser, so they still answer (without the hosted
  model). All other features work.
- Project-subpath hosting (e.g. `https://user.github.io/Bhandara_Restaurant/`)
  requires setting `basePath`/`assetPrefix`; the default config assumes a domain
  root.

---

## Before you go live (owner checklist)

Every item is still marked `TODO` / `TODO-VERIFY` in `lib/data.js`.

- [ ] Confirm the primary phone `070285 72525` on the Google listing.
- [ ] Confirm the **WhatsApp** number (currently assumed to be the phone,
      `contact.whatsapp.verified: false`).
- [ ] Confirm the alternate numbers `+91 86001 23278` / `+91 8767 25 38 32`;
      keep only the correct ones.
- [ ] Confirm **opening hours**. Google: 7:30 am – 11:30 pm daily; other
      listings: 7:00 am – 11:00 pm. Update `hours` + `hours.display`.
- [ ] Replace the sample menu with the real menu and clear the sample note.
- [ ] Add real prices (currently `null`, displayed as `₹ —`).
- [ ] Replace the three sample reviews with real, permission-checked quotes.
- [ ] Add official **Zomato**, **Swiggy** and **District** URLs.
- [ ] Replace the Google Maps embed with the official place embed.
- [ ] Add official **Instagram** and **Facebook** profiles.
- [ ] Replace illustrated placeholders with real photos and update alt text.
- [ ] Replace the OG image and apple-touch-icon with brand assets.
- [ ] Set `seo.siteUrl` to the live domain.
- [ ] Re-check the Google review count (currently 180+) and both 4.1 ratings.
- [ ] Re-run Lighthouse and a screen-reader spot check after content changes.

---

## Notes

- **Fonts** are loaded through `next/font/google` (self-hosted at build time):
  Fraunces for Latin display and Mukta for body + Devanagari. The wordmark uses
  Mukta 700 so its anusvara renders cleanly.
- **Theme** is intentionally dark-only; colour tokens are in `app/globals.css`.
- **Motion** respects `prefers-reduced-motion`; the ticker becomes a static wrap.
- **The map iframe** is third-party content. Add a privacy/cookie notice if your
  deployment requires one.
- No existing logo or photography was supplied; the wordmark, thali illustration
  and gallery art were created for this site as placeholders.
