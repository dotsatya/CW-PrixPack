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
- **Hero (`components/HeroSection.tsx`):** Editorial split hero pairing `"From anytime to anyplace."` copy and CTAs with night truck-stop photography (`public/images/hero-truck-night.jpg`) and an after-7pm highlight badge (`AfterSevenBadge`).
- **How It Works (`components/HowItWorksSection.tsx` & `components/HowItWorksGraphic.tsx`):** Borderless 4-stage isometric relay SVG (`Drop off` → `Driver pickup` → `On the road` → `Final handoff`) alongside a 4-step list.
- **Why Drive (`components/WhyDriveSection.tsx` & `components/why-drive3d/WhyDriveGraphic.tsx`):** Driver value proposition paired with a borderless side-profile semi-truck & package-handoff SVG with animated highway markings (`useReducedMotion()` aware).
- **What's Coming (`components/WhatsComingSection.tsx`):** Sticky left column featuring a prelaunch highway gantry & parked semi-truck SVG (`COMING SOON / NOT LIVE YET · PRELAUNCH`) paired with the 3-milestone prelaunch overview.
- **FAQ (`components/FaqSection.tsx`):** Left sticky front-view cab/driver thinking (`?`) SVG paired with an 8-item expandable demo accordion (`CLIENT_FAQ_ITEMS`) ready for client-approved Q&A copy.
- **Footer (`components/Footer.tsx`):** Aligned `1440px` closing CTA card and minimal footer with section anchors and two-line `From the team behind PrixTrip` / `Coming soon – not live yet.` attribution.
- **Responsive & SEO:** Safe-area mobile/tablet padding, `min-h-[48px]` touch targets, OpenGraph & Twitter metadata, and `viewport` configuration in `app/layout.tsx`.

## Project Structure

```text
app/
├── globals.css                    # Obsidian & signal-green tokens, typography wrapping, reduced-motion rules
├── layout.tsx                     # Root layout, Google Fonts, SEO metadata, viewport, skip link
└── page.tsx                       # Landing page composition
components/
├── ui/
│   ├── accordion.tsx              # Base UI FAQ accordion
│   └── button.tsx                 # Base UI button primitive
├── BrandMark.tsx                  # PrixPack SVG emblem
├── DriverOnboardingLink.tsx       # Shared CTA reading DRIVER_ONBOARDING_DESTINATION
├── FaqSection.tsx                 # #faq section with driver-thinking SVG + 8 demo FAQ items
├── Footer.tsx                     # Closing CTA banner + minimal PrixPack by PrixTrip footer
├── HeroSection.tsx                # Split editorial hero with night truck-stop photography
├── HowItWorksGraphic.tsx          # Borderless 4-step isometric relay SVG
├── HowItWorksSection.tsx          # #how-it-works section
├── MotionProvider.tsx             # Global MotionConfig respecting reducedMotion="user"
├── Navbar.tsx                     # Sticky navigation + responsive mobile drawer
├── Reveal.tsx                     # Scroll reveal wrapper
├── SpotlightCard.tsx              # Optional interactive spotlight card component
├── WhatsComingSection.tsx         # #whats-coming section with prelaunch highway gantry SVG
├── WhyDriveSection.tsx            # #why-drive section
└── why-drive3d/
    ├── WhyDriveGraphic.tsx        # Borderless semi-truck & driver SVG with animated highway lane
    └── WhyDriveSceneCanvas.tsx    # Reserved module slot
lib/
├── prixpack-config.ts             # NAV_LINKS and DRIVER_ONBOARDING_DESTINATION (currently href: null)
└── utils.ts                       # Class-name helper (cn)
public/
└── images/
    ├── hero-truck-night.jpg       # Night truck-stop hero photograph
    ├── highway-night.jpg          # Night highway photograph
    └── why-drive-truck.jpg        # Night truck photograph
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint (`eslint-config-next`) |
| `npx tsc --noEmit` | Run TypeScript type checking |

## Configuration

Update `DRIVER_ONBOARDING_DESTINATION` in [`lib/prixpack-config.ts`](lib/prixpack-config.ts) when the live driver onboarding destination is confirmed:

```ts
export const DRIVER_ONBOARDING_DESTINATION: DriverOnboardingDestination = {
  href: null, // Set to external PrixTrip URL and isExternal: true once confirmed
  isExternal: false,
  label: "Join the driver list",
};
```

While `href` is `null`, `DriverOnboardingLink` renders an `aria-disabled="true"` button so prelaunch CTAs never lead to a broken route. Replace `CLIENT_FAQ_ITEMS` in [`components/FaqSection.tsx`](components/FaqSection.tsx) when client-approved FAQ copy is ready.
