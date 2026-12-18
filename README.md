# PrixPack — Prelaunch Landing Page

Prelaunch marketing site for **PrixPack** (*By PrixTrip*), a freight-corridor package relay built around rush and after-hours shipments carried by truck drivers with truck-stop handoffs.

> **Prelaunch Scope:** PrixPack is currently in prelaunch (`Coming soon - not live yet`). No package booking flow, rate calculator, or live form submission is active, and driver onboarding links stay in a pending state until the confirmed PrixTrip URL is configured.

## Tech Stack

- **Framework:** Next.js `16.5.1` (App Router, Turbopack, Cache Components)
- **UI & Language:** React `19.3.1`, TypeScript `^5`
- **Styling:** Tailwind CSS `4.3.3` with CSS design tokens (`app/globals.css`)
- **Typography:** `Bricolage Grotesque`, `Public Sans`, and `JetBrains Mono` via `next/font/google`
- **Components, Motion & Icons:** shadcn/ui (`@base-ui/react`), `motion`, `pulsoicon-react`

## Key Features & Sections

- **Navigation (`components/Navbar.tsx`):** Sticky header (`1440px` container) with `BrandMark`, section anchors, `DriverOnboardingLink` CTA, and an accessible mobile drawer with safe-area inset handling.
- **Hero (`components/HeroSection.tsx`):** Responsive split/stacked hero pairing night truck-stop photography (`public/images/hero-truck-night.jpg` with the white `PrixPack` trailer wordmark) and the top-right `AfterSevenBadge` with `"From anytime to anyplace."` copy and CTAs. On mobile and tablet, the framed truck photo sits at the top above the headline and CTAs; on desktop, the photography aligns to the `1280px` container behind the copy.
- **Consistent Sticky-Left Sections:** All sections below the hero share a 12-column editorial layout with a sticky left column (`lg:sticky lg:top-24`) and a scrolling right column:
  - **How It Works (`components/HowItWorksSection.tsx` & `components/HowItWorksGraphic.tsx`):** 4-stage isometric relay SVG (`Drop off` → `Driver pickup` → `On the road` → `Final handoff`) paired with a 4-step list.
  - **Why Drive (`components/WhyDriveSection.tsx` & `components/why-drive3d/WhyDriveGraphic.tsx`):** Driver value proposition, primary CTA, and side-profile semi-truck & package-handoff SVG with animated highway markings (`useReducedMotion()` aware).
  - **What's Coming (`components/WhatsComingSection.tsx`):** Prelaunch highway gantry & parked semi-truck SVG (`COMING SOON / NOT LIVE YET · PRELAUNCH`) paired with the 3-milestone prelaunch overview.
  - **FAQ (`components/FaqSection.tsx`):** Sticky left front-view cab/driver thinking (`?`) SVG paired with the expandable FAQ accordion (`CLIENT_FAQ_ITEMS`) ready for client-approved Q&A copy.
- **Footer (`components/Footer.tsx`):** Aligned `1440px` closing CTA card and minimal footer with section anchors and two-line `From the team behind PrixTrip` / `Coming soon – not live yet.` attribution.
- **Resilient Scroll Reveals (`components/Reveal.tsx`):** Elements render visible in SSR HTML (`opacity: 1`) so content is never stuck blank on slow mobile hydration or LAN previews, then smoothly reveal below-the-fold items via `IntersectionObserver`.
- **Responsive & SEO:** Safe-area mobile/tablet padding, `min-h-[48px]` touch targets, `metadataBase`, canonical URL, OpenGraph & Twitter metadata (`app/layout.tsx`), Schema.org JSON-LD (`app/page.tsx`), `app/robots.ts`, `app/sitemap.ts`, and `app/manifest.ts`.

## Project Structure

```text
app/
├── globals.css                    # Obsidian & signal-green tokens, typography wrapping, reduced-motion rules
├── layout.tsx                     # Root layout, Google Fonts, SEO metadata, viewport, skip link
├── manifest.ts                    # Web app manifest (/manifest.webmanifest)
├── page.tsx                       # Landing page composition + JSON-LD structured data
├── robots.ts                      # Crawl rules & sitemap pointer (/robots.txt)
└── sitemap.ts                     # XML sitemap (/sitemap.xml)
components/
├── ui/
│   ├── accordion.tsx              # Base UI FAQ accordion
│   └── button.tsx                 # Base UI button primitive
├── BrandMark.tsx                  # PrixPack SVG emblem
├── DriverOnboardingLink.tsx       # Shared CTA reading DRIVER_ONBOARDING_DESTINATION
├── FaqSection.tsx                 # #faq section with sticky driver-thinking SVG + FAQ accordion
├── Footer.tsx                     # Closing CTA banner + minimal PrixPack by PrixTrip footer
├── HeroSection.tsx                # Hero with night truck-stop photography & AfterSevenBadge
├── HowItWorksGraphic.tsx          # Borderless 4-step isometric relay SVG
├── HowItWorksSection.tsx          # #how-it-works sticky-left / scrolling-right section
├── MotionProvider.tsx             # Global MotionConfig respecting reducedMotion="user"
├── Navbar.tsx                     # Sticky navigation + responsive mobile drawer
├── Reveal.tsx                     # SSR-safe IntersectionObserver scroll reveal wrapper
├── SpotlightCard.tsx              # Optional interactive spotlight card component
├── WhatsComingSection.tsx         # #whats-coming section with prelaunch highway gantry SVG
├── WhyDriveSection.tsx            # #why-drive sticky-left / scrolling-right section
└── why-drive3d/
    ├── WhyDriveGraphic.tsx        # Borderless semi-truck & driver SVG with animated highway lane
    └── WhyDriveSceneCanvas.tsx    # Reserved module slot
lib/
├── prixpack-config.ts             # SITE_URL, SITE_NAME, SITE_DESCRIPTION, NAV_LINKS & DRIVER_ONBOARDING_DESTINATION
└── utils.ts                       # Class-name helper (cn)
public/
└── images/
    ├── hero-truck-night.jpg       # Branded PrixPack night truck-stop photograph
    ├── highway-night.jpg          # Night highway photograph
    └── why-drive-truck.jpg        # Night truck photograph
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. For testing on a phone over your local network, `next.config.ts` includes `allowedDevOrigins` (e.g. `192.168.29.47`, `localhost`, `127.0.0.1`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint (`eslint-config-next`) |
| `npx tsc --noEmit` | Run TypeScript type checking |

## Configuration

1. **Production Site URL (`NEXT_PUBLIC_SITE_URL`):**
   - `SITE_URL` in [`lib/prixpack-config.ts`](lib/prixpack-config.ts) reads `process.env.NEXT_PUBLIC_SITE_URL` and defaults to `http://localhost:3000` during prelaunch demo review so no unconfirmed domain is hardcoded.
   - Set `NEXT_PUBLIC_SITE_URL=https://your-confirmed-domain.com` in `.env` / hosting settings before production deployment so canonical tags, OpenGraph URLs, `robots.txt`, `sitemap.xml`, and JSON-LD resolve to the final domain.

2. **Driver Onboarding Destination (`DRIVER_ONBOARDING_DESTINATION`):**
   Update [`lib/prixpack-config.ts`](lib/prixpack-config.ts) when the live driver onboarding destination is confirmed:

   ```ts
   export const DRIVER_ONBOARDING_DESTINATION: DriverOnboardingDestination = {
     href: null, // Set to external PrixTrip URL and isExternal: true once confirmed
     isExternal: false,
     label: "Join the driver list",
   };
   ```

   While `href` is `null`, `DriverOnboardingLink` renders an `aria-disabled="true"` button so prelaunch CTAs never lead to a broken route.

3. **FAQ Content (`CLIENT_FAQ_ITEMS`):**
   Replace `CLIENT_FAQ_ITEMS` in [`components/FaqSection.tsx`](components/FaqSection.tsx) when client-approved FAQ copy is ready.
