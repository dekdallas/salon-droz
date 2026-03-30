# CLAUDE.md — Salon Droz Website

## Project Overview

You are building a website for **Salon Droz**, a beloved one-man barbershop run by Roz
in the Rutland neighbourhood of Kelowna, BC. Roz has been cutting hair for decades.
Customers drive across the city for him. He has zero web presence — no website, a
Facebook page last updated in 2018, and is fully booked by word of mouth alone.

The goal is a **polished, timeless, easy-to-use website** that feels like it was built
by a professional agency — not an AI tool. Every decision should reflect intentionality.
This is not a template. It should feel crafted.

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Deployment:** Vercel
- **Language:** JavaScript (no TypeScript)
- **Images:** Next.js `<Image>` component for all images
- **Fonts:** Load via `next/font/google` — see Typography section below

### Setup commands (run once)
```bash
npx create-next-app@latest salon-droz --js --tailwind --app --no-src-dir --import-alias "@/*"
cd salon-droz
```

---

## Business Information (source of truth)

| Field | Value |
|---|---|
| Business name | Salon Droz |
| Owner / Barber | Roz |
| Type | Barbershop & Hair Salon |
| Address | 162 Rutland Rd N, Kelowna, BC V1X 3B2 |
| Phone | (250) 491-4466 |
| Neighbourhood | Rutland, Kelowna |
| Online booking | https://www.fresha.com/a/salon-droz-kelowna-162-rutland-road-north-95g6e5qk |
| Website | None currently |
| Google rating | 4.7 / 5 |
| Fresha rating | 5.0 / 5 (206 reviews) |
| Price range | $$ |

### Hours
| Day | Hours |
|---|---|
| Monday | Closed |
| Tuesday | 8:30 AM – 5:00 PM |
| Wednesday | 8:30 AM – 5:00 PM |
| Thursday | 8:30 AM – 5:00 PM |
| Friday | 8:30 AM – 5:00 PM |
| Saturday | 9:00 AM – 2:00 PM |
| Sunday | Closed |

### Services & Pricing
| Service | Price |
|---|---|
| Haircut | $35 |
| Haircut + Wash | $45 |
| Boys Haircut (under 12) | $18 |
| Perms (short hair) | $100 |
| Charcoal Mask | $40 |
| Men's Chemical Service | $20–$28 |

### Voice of Customer (use verbatim in copy where appropriate)
These are real reviews — they are the soul of the brand. Use them.
- *"He gives you a $60 haircut for like $30"*
- *"I drive clear across the city every second Saturday — he's the only person I trust"*
- *"Roz is like family. The haircut pays for itself but the conversations are priceless"*
- *"I've been going to him for over a decade — his precision is unparalleled"*
- *"Roz cut all the neighbourhood kids' hair — in a multicultural neighbourhood, it's a skill"*
- *"One of this city's hidden gems"*
- *"When my son gets a compliment on his haircut he says: Yup, Roz takes care of me"*

---

## Site Structure

```
/                   → Home
/services           → Services & Pricing
/about              → About Roz
/book               → Book an Appointment
/contact            → Contact & Hours
```

### Shared layout
- Sticky top navbar: logo/name left, nav links right, "Book Now" CTA button
- Mobile hamburger menu (smooth slide-down, keyboard accessible)
- Footer: address, phone, hours summary, Fresha booking link, Google Maps link

---

## Page Specs

### `/` — Home
- Full-width hero: Roz's name, a single powerful tagline (e.g. "Kelowna's Best-Kept
  Secret"), and a "Book an Appointment" CTA
- Short 2–3 sentence intro about the shop — warm, human, not corporate
- "Why Roz?" section — 3 value props pulled from real reviews (trust, precision,
  community)
- Pulled quote section: one standout customer review displayed large, like a magazine
  pull quote
- Services preview: show 3–4 services with prices, link to full services page
- `<OpenStatus />` component showing live open/closed state
- "Book Now" CTA section at the bottom of the page

### `/services`
- Full services list, clearly organised with prices
- Note that prices are current as of the site launch date
- Short copy intro: warm, not salesy
- CTA to book at the bottom

### `/about`
- Roz's story told with warmth — decades of experience, the multicultural Rutland
  neighbourhood, the fact that he knows his regulars by name
- Mention that clients bring their sons, follow him for years, drive across the city
- This page should feel like meeting someone, not reading a LinkedIn bio
- "Come say hello" CTA at the bottom

### `/book`
- Clean, distraction-free page
- Primary CTA: link to Fresha booking page (opens in new tab)
- Secondary option: click-to-call phone number
- Short note: "Roz books up quickly — book ahead to secure your spot"
- Hours displayed clearly with `<OpenStatus />` component

### `/contact`
- Address with embedded Google Maps iframe
- Phone: click-to-call `<a href="tel:2504914466">`
- Full hours table with today highlighted
- `<OpenStatus />` component
- Note: no contact form — direct contact only

---

## Design Direction

### Aesthetic — "Classic Craft, No Nonsense"

This is NOT a trendy barbershop brand. Roz has been cutting hair longer than most
Instagram barbers have been alive. The design should communicate: **mastery,
trustworthiness, warmth, and deep community roots.**

Think: a well-worn leather barber chair, the smell of pomade, a neighbourhood shop
that's been there forever. Refined and classic — not hipster, not corporate, not
template-y.

**Avoid at all costs:**
- Purple gradients
- Generic sans-serif fonts that look like a SaaS startup
- Cards with drop shadows everywhere
- Animations that spin, bounce, or feel gimmicky
- Anything that looks like a Squarespace or Wix template
- Rounded pill buttons
- Blue anywhere in the UI

### Colour Palette
```css
--color-primary:      #1C1007;   /* near-black warm espresso — hero backgrounds */
--color-secondary:    #8B1A1A;   /* deep barber red — primary buttons, accents */
--color-accent:       #C9A84C;   /* aged brass / gold — borders, highlights, quotes */
--color-surface:      #F5F0E8;   /* warm cream — light section backgrounds */
--color-surface-2:    #EDE7D9;   /* slightly deeper cream — alternating sections */
--color-text:         #1C1007;   /* primary text on light backgrounds */
--color-text-muted:   #6B5B4E;   /* warm medium brown — captions, secondary text */
--color-border:       #D4C5B0;   /* subtle warm border between elements */
```

Dark sections (hero, CTAs): `--color-primary` background, `--color-surface` text.
Light sections (body content): `--color-surface` background, `--color-text` text.

### Typography
```js
// In app/layout.js — load via next/font/google
import { Playfair_Display, Source_Serif_4 } from 'next/font/google'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-display',
})

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  variable: '--font-body',
})
```

- **Display / headings:** Playfair Display — elegant, editorial, timeless serif
- **Body:** Source Serif 4 — warm, readable, not sterile
- **NEVER use:** Inter, Roboto, system-ui, Arial — these make it look AI-generated
- H1: 56–72px desktop / 36–44px mobile
- H2: 36–44px desktop / 28–32px mobile
- H3: 24–28px
- Body: 17–18px, line-height 1.75
- Letter-spacing on display headings: `tracking-wide` (0.02–0.05em)

### Layout Principles
- **Generous whitespace** — sections breathe, nothing feels cramped
- **No card grids everywhere** — use typographic hierarchy and ruled lists instead
- Section max content width: `1100px`, centered with `mx-auto`
- Alternating section backgrounds: `--color-primary` ↔ `--color-surface` ↔
  `--color-surface-2` to create visual rhythm without borders
- Section dividers: thin `1px` line in `--color-border` or a decorative SVG rule
  (a simple horizontal line with a small diamond centred on it)
- Mobile padding: `px-5` minimum on all sides

### UI Components

**Primary Button:**
```
bg: --color-secondary | text: white | px-8 py-4
border-radius: none (0) or rounded-sm (2px) — never pill-shaped
text: uppercase tracking-widest text-sm font-semibold
hover: brightness-110 | transition: 200ms ease
```

**Secondary Button / Ghost:**
```
border: 1px solid --color-accent | text: --color-accent | bg: transparent
Same sizing as primary
hover: bg --color-accent text --color-primary
```

**Navbar:**
- Background: `--color-primary`
- "SALON DROZ" wordmark in Playfair Display, letter-spaced
- Nav links: small, tracked, `--color-surface` text, hover: underline via CSS
- "Book Now" button: ghost style (gold border/text)
- On scroll past 80px: adds `border-bottom: 1px solid rgba(255,255,255,0.1)`

**Pull Quote:**
```
Oversized opening " in --color-accent at 96–120px, decorative only
Quote text: Playfair Display italic, 22–26px, centred
Attribution: small-caps, 13px, --color-text-muted
Max-width: 680px, centred, generous vertical padding (py-16)
Background: --color-primary (dark section) for contrast
```

**Services List (NOT cards):**
```
Each row: flex justify-between items-baseline
Left: service name in Source Serif 4, normal weight
Middle: dotted border (border-b border-dashed --color-border, flex-grow)
Right: price, tabular nums, font-weight 600
Separator: thin border-b between rows
Category headers: text-xs uppercase tracking-widest --color-text-muted, mb-3 mt-8
```

**Hours Display:**
```
Two-column flex: day name left, hours right
Closed days: 50% opacity on the entire row
Today's row: left border 2px --color-accent, slight background tint, font-weight 600
Format: "Tuesday" not "Tue" | "8:30 AM" not "08:30"
```

---

## User-Friendliness Rules (Non-Negotiable)

These are what separate a professional build from a vibe-coded one.
Every single item must be implemented before a page is considered done.

### Accessibility
- All `<img>` and `<Image>` must have descriptive, specific `alt` text
  (not "image" or "photo" — say what's in it)
- Never remove `:focus-visible` — style it with `outline: 2px solid var(--color-accent)`
  and `outline-offset: 3px`
- Colour contrast: minimum 4.5:1 for body text, 3:1 for large text (WCAG AA)
- All clickable elements: minimum 48×48px tap target on mobile
- Semantic HTML throughout — `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Heading hierarchy must be correct — never skip from `<h1>` to `<h3>`
- All `<a>` elements with icon-only content must have `aria-label`
- Mobile hamburger button: `aria-expanded`, `aria-controls`, `aria-label="Open menu"`

### Mobile Experience
- Mobile-first CSS — write mobile styles first, layer up with `md:` and `lg:`
- Test breakpoints: 375px, 390px, 414px, 768px, 1024px, 1280px
- Hamburger menu: keyboard accessible — opens with Enter/Space, closes with Escape
- Phone number: `<a href="tel:2504914466">(250) 491-4466</a>` on every page footer
- Fresha booking link: `target="_blank" rel="noopener noreferrer"`
- Zero horizontal scroll at any viewport width — test this explicitly
- Touch targets for nav links: minimum 44px height

### Performance
- Use `next/image` for all images — always set `width`, `height`
- Hero image: add `priority` prop to preload it
- Never use `@import` for fonts — always `next/font/google`
- No heavy animation libraries — CSS transitions only
- No layout shift on load — reserve image dimensions correctly

### Readability
- Paragraphs: `max-w-prose` (65ch) or `max-w-2xl` — never full-width text blocks
- Line height: minimum `leading-relaxed` (1.625) for body, `leading-tight` for headings
- Never use `#000` on `#fff` — use the warm palette colours
- Minimum font size: 16px body, 13px captions — nothing smaller
- Section vertical spacing: `py-20` desktop, `py-14` mobile minimum

### Navigation & Wayfinding
- Active nav link visually indicated: underline or `--color-accent` colour
- Every page has exactly one `<h1>` describing the page
- "Book Now" CTA appears in: navbar, hero section, and bottom of every page
  (use the reusable `<BookingCTA />` component)
- Phone number in footer of every page, formatted as click-to-call link
- Current page link in navbar should NOT be a clickable link (use `aria-current="page"`)

### Copy Standards
- No Lorem Ipsum anywhere in the final build
- Placeholder content must be marked: `{/* TODO: replace with client photo */}`
- No "Click here" — use descriptive link text: "Book an appointment with Roz"
- No ALL CAPS in body copy (CSS small-caps is fine for labels)
- Hours: "Tuesday – Friday, 8:30 AM – 5:00 PM" not "Tue-Fri 08:30-17:00"
- Oxford comma, Canadian spelling (colour, neighbourhood, favourite)

---

## OpenStatus Component

Build `components/OpenStatus.js` — a reusable live open/closed indicator.

**Behaviour:**
- Reads current time in `America/Vancouver` timezone via `Intl.DateTimeFormat`
- Shows green pulsing dot + "Open Now" when within business hours
- Shows grey dot + "Closed" when outside hours
- Shows "Opens [Day] at [Time]" when closed — finds next opening day
- Re-checks every 60 seconds via `useEffect` interval
- Renders nothing during SSR (use `useState` with `mounted` guard to avoid hydration
  mismatch)

**Schedule data (copy exactly):**
```js
const SCHEDULE = {
  0: null,                                   // Sunday
  1: null,                                   // Monday
  2: { open: '08:30', close: '17:00' },      // Tuesday
  3: { open: '08:30', close: '17:00' },      // Wednesday
  4: { open: '08:30', close: '17:00' },      // Thursday
  5: { open: '08:30', close: '17:00' },      // Friday
  6: { open: '09:00', close: '14:00' },      // Saturday
}
```

**Visual:**
```
● Open Now          ← green dot (#22c55e), small pulse animation
● Closed · Opens Tuesday at 8:30 AM    ← grey dot (#9ca3af)
```

Used on: Home hero, `/book` page, `/contact` page.

---

## BookingCTA Component

Build `components/BookingCTA.js` — reusable bottom-of-page booking section.

```
Dark background (--color-primary)
Centered content, py-20
Heading: "Ready for a great haircut?" (Playfair Display, ~36px)
Subtext: "Roz books up fast. Secure your spot online or give him a call."
Two buttons side by side (stack on mobile):
  Primary: "Book Online" → Fresha URL, target="_blank"
  Secondary ghost: "Call (250) 491-4466" → tel: link
```

---

## Component File Structure

```
/app
  layout.js              ← fonts, global metadata, Navbar, Footer
  page.js                ← Home
  /services/page.js
  /about/page.js
  /book/page.js
  /contact/page.js

/components
  Navbar.js              ← sticky dark nav, hamburger, Book Now button
  Footer.js              ← address, hours summary, phone, links
  OpenStatus.js          ← live open/closed indicator
  ServicesList.js        ← services + pricing, definition-list style
  PullQuote.js           ← large editorial quote block
  BookingCTA.js          ← reusable bottom CTA section (used on every page)
  HoursTable.js          ← hours display, today highlighted
```

---

## SEO & Metadata

```js
// app/layout.js
export const metadata = {
  title: {
    default: 'Salon Droz | Kelowna Barbershop',
    template: '%s | Salon Droz',
  },
  description: "Kelowna's most trusted barber. Roz has been cutting hair in Rutland for decades. Precision cuts, great prices, real community. Book your appointment today.",
  keywords: ['barber Kelowna', 'haircut Kelowna', 'Rutland barber', 'Salon Droz', 'best barber Kelowna'],
  openGraph: {
    title: 'Salon Droz | Kelowna Barbershop',
    description: "Trusted by Kelowna families for decades.",
    url: 'https://salondroz.ca',
    siteName: 'Salon Droz',
    locale: 'en_CA',
    type: 'website',
  },
}
```

Per-page metadata overrides title and description using `export const metadata = {}` in
each `page.js` file.

---

## Deployment

- Deploy to **Vercel**: run `vercel` in the project root
- Accept all defaults — Vercel auto-detects Next.js
- Suggested domain: `salondroz.ca` or `rozbarber.ca`
- Register via Namecheap or Google Domains, point DNS to Vercel

---

## What We Are NOT Building

- No online payment processing
- No e-commerce
- No user accounts or login
- No blog or CMS
- No contact form
- No chat widget or pop-ups
- No cookie banner (no tracking)
- No autoplay video
- No third-party analytics scripts

**Rule:** if it's not in this brief, don't add it. A focused, fast, well-crafted
5-page site beats a bloated one every time.

---

## Anti-Vibe-Code Checklist

Run through this before marking any page as done:

- [ ] No default Tailwind blue anywhere — every colour from the palette above
- [ ] No `rounded-xl` or `rounded-2xl` on buttons — `rounded-none` or `rounded-sm` only
- [ ] No card grid with drop shadows as the primary layout pattern
- [ ] No gradient text or gradient backgrounds
- [ ] No emoji in headings or navigation
- [ ] No Inter, Roboto, or system fonts — Playfair Display + Source Serif 4 only
- [ ] Spacing is consistent — uses Tailwind scale, no random arbitrary values
- [ ] All interactive states styled: `:hover`, `:focus-visible`, `:active`
- [ ] Mobile tested at 375px — nothing overflows, no horizontal scroll
- [ ] Every page has exactly one `<h1>`
- [ ] Phone number is a working `<a href="tel:2504914466">` link
- [ ] Booking button links to the correct Fresha URL and opens in new tab
- [ ] No Lorem Ipsum in any visible text
- [ ] `<OpenStatus />` is mounted-guarded (no SSR hydration mismatch)
- [ ] `<BookingCTA />` appears at the bottom of every page
- [ ] Heading hierarchy is correct on every page (h1 → h2 → h3, no skips)
- [ ] All images have descriptive alt text
