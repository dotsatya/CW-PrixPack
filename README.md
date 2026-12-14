# PrixPack — Prelaunch Landing Page

Prelaunch marketing site for **PrixPack**, a freight-corridor package relay built around rush and after-hours shipments moving via truck drivers with truck-stop handoffs.

> **Prelaunch Scope:** PrixPack is currently in prelaunch (`Coming soon - not live yet`). This site intentionally does not include a package delivery-booking flow or rate calculator.

## Tech Stack

- **Framework:** Next.js `16.5.1` (App Router, Turbopack, Cache Components)
- **UI & Language:** React `19.3.1`, TypeScript `^5`
- **Styling:** Tailwind CSS `4.3.3` with CSS design tokens (`app/globals.css`)
- **Typography:** `Bricolage Grotesque`, `Public Sans`, and `JetBrains Mono` via `next/font/google`
- **Components & Motion:** shadcn/ui (`@base-ui/react`), `@react-bits/SpotlightCard-TS-TW`, `motion`, and `pulsoicon-react`

## Getting Started

Install dependencies and run the development server:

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

## Project Structure

```text
app/
├── driver-list/page.tsx       # Prelaunch driver onboarding placeholder route
├── globals.css                # Obsidian & signal-green tokens, selection, reduced-motion rules
├── layout.tsx                 # Root layout, Google Fonts, and page metadata
└── page.tsx                   # Landing page composition
components/
├── ui/
│   ├── accordion.tsx          # FAQ accordion (using pulsoicon-react chevrons)
│   └── button.tsx             # Base UI button primitive
├── BrandMark.tsx              # PrixPack SVG emblem
├── DriverOnboardingLink.tsx   # Shared CTA wired to DRIVER_ONBOARDING_DESTINATION
├── FaqSection.tsx             # #faq section ready for client-supplied Q&A items
├── Footer.tsx                 # Design-1-inspired closing CTA + PrixPack by PrixTrip footer
├── HeroSection.tsx            # Design 2 split editorial hero, shipper placeholder, brightened truck photo
├── HowItWorksSection.tsx      # #how-it-works static 4-step truck-stop handoff overview
├── MotionProvider.tsx         # Global MotionConfig with user reduced-motion respect
├── Navbar.tsx                 # Sticky top navigation ("PrixPack BY PRIXTRIP") with mobile drawer
├── Reveal.tsx                 # Compositor-only scroll reveal wrapper
├── WhatsComingSection.tsx     # #whats-coming 3-milestone prelaunch overview
└── WhyDriveSection.tsx        # #why-drive benefits list paired with highway photography
lib/
├── prixpack-config.ts         # Navigation links and configurable driver onboarding destination
└── utils.ts                   # Class-name helper
public/
└── images/
    ├── hero-truck-night.jpg   # Wide night truck-stop hero photograph
    └── highway-night.jpg      # Wide night highway photograph for How It Works
```

## Client Integration Points

### 1. Driver Onboarding URL / Flow

All `"Join the driver list"` CTAs read from `DRIVER_ONBOARDING_DESTINATION` in [`lib/prixpack-config.ts`](lib/prixpack-config.ts):

```ts
export const DRIVER_ONBOARDING_DESTINATION: DriverOnboardingDestination = {
  href: "/driver-list",
  isExternal: false,
  label: "Join the driver list",
  statusNote:
    "Prelaunch placeholder route — ready to connect to the finalized PrixTrip driver onboarding URL or form flow.",
};
```

- **External URL:** Set `href` to the confirmed PrixTrip onboarding URL and set `isExternal: true`.
- **Embedded Form:** Keep `href: "/driver-list"` and replace the placeholder in [`app/driver-list/page.tsx`](app/driver-list/page.tsx) with the finalized form flow.

### 2. Shipper Qualification Questions

An internal review placeholder sits directly below the headline and service introduction in [`components/HeroSection.tsx`](components/HeroSection.tsx) (without invented questions or a live form):

```tsx
{/* Mount point: inject client-supplied shipper qualification questions here once supplied */}
```

Insert the client-supplied shipper qualification component at that line when ready.
