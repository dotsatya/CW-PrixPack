# PrixPack — Prelaunch Landing Page

Prelaunch marketing site for **PrixPack by PrixTrip**, a logistics platform connecting shippers who need urgent or after-hours package delivery with truck drivers already travelling along suitable highway routes via truck-stop handoffs.

> **Prelaunch Scope:** PrixPack is currently in prelaunch (`Coming soon – not live yet`). This site intentionally does not include a package delivery-booking flow or rate calculator.

## Tech Stack

- **Framework:** Next.js `16.5.1` (App Router, Turbopack, Cache Components)
- **UI & Language:** React `19.3.1`, TypeScript `^5`
- **3D & Scroll Motion:** `three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, `@gsap/react`, `motion`
- **Styling & Icons:** Tailwind CSS `4.3.3` with CSS design tokens (`app/globals.css`), `pulsoicon-react`, shadcn/ui (`@base-ui/react`)
- **Typography:** `Bricolage Grotesque`, `Public Sans`, and `JetBrains Mono` via `next/font/google`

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
├── driver-list/page.tsx       # Configurable driver onboarding destination route
├── globals.css                # #080A09 / #111512 / #27D968 tokens, touch & reduced-motion rules
├── layout.tsx                 # Root layout, Google Fonts, viewport & metadata
└── page.tsx                   # Landing page composition
components/
├── journey3d/
│   ├── DeliveryPackage.tsx    # Independent animated 3D cardboard parcel
│   ├── HighwayEnvironment.tsx # Curved 3D asphalt road, instanced pines/poles, Truck Stops A & B
│   ├── JourneySceneCanvas.tsx # Lazy-loaded R3F Canvas, camera damping, environment lighting
│   ├── SemiTruckModel.tsx     # Procedural articulated Class-8 semi-truck fallback
│   └── journeyPath.ts         # Corridor CatmullRomCurve3, camera waypoints & stage timing
├── ui/
│   ├── accordion.tsx          # FAQ accordion (using pulsoicon-react chevrons)
│   └── button.tsx             # Base UI button primitive
├── BrandMark.tsx              # PrixPack SVG emblem
├── DriverOnboardingLink.tsx   # Shared CTA wired to DRIVER_ONBOARDING_DESTINATION
├── FaqSection.tsx             # #faq section ready for client-supplied Q&A items
├── Footer.tsx                 # Final CTA ("Be part of the PrixPack network.") and footer links
├── HeroSection.tsx            # Split editorial hero, shipper mount point, night truck photo
├── HowItWorksJourney.tsx      # #how-it-works sticky 3D scroll-driven journey + static fallback
├── MotionProvider.tsx         # Global MotionConfig with user reduced-motion respect
├── Navbar.tsx                 # Sticky top navigation with mobile drawer
├── Reveal.tsx                 # Compositor-only scroll reveal wrapper
├── WhatsComingSection.tsx     # #whats-coming prelaunch notice
└── WhyDriveSection.tsx        # #why-drive driver benefit themes
lib/
├── prixpack-config.ts         # Navigation links and configurable driver onboarding destination
└── utils.ts                   # Class-name helper
public/
└── images/
    ├── hero-truck-night.jpg   # Night truck-stop hero photograph
    └── highway-night.jpg      # Night highway poster / reduced-motion fallback image
```

## Client Integration Points

### 1. Driver Onboarding URL / Flow

All `"Join the driver list"` CTAs read from `DRIVER_ONBOARDING_DESTINATION` in [`lib/prixpack-config.ts`](lib/prixpack-config.ts):

- **External URL:** Set `href` to the confirmed PrixTrip onboarding URL and set `isExternal: true`.
- **Embedded Form:** Keep `href: "/driver-list"` and replace the placeholder in [`app/driver-list/page.tsx`](app/driver-list/page.tsx) with the finalized form flow.

### 2. Shipper Qualification Questions

A commented JSX mount point sits directly below the `"From anytime to anyplace."` headline in [`components/HeroSection.tsx`](components/HeroSection.tsx):

```tsx
{/* Mount point: inject client-supplied shipper qualification questions here once supplied */}
```

### 3. Client-Supplied FAQ Items

[`components/FaqSection.tsx`](components/FaqSection.tsx) exports `CLIENT_FAQ_ITEMS` (empty during prelaunch) and renders the accessible accordion automatically once items are supplied.

### 4. 3D Semi-Truck Model Fallback

Because no `.glb`/`.gltf` semi-truck asset exists in `public/`, [`components/journey3d/SemiTruckModel.tsx`](components/journey3d/SemiTruckModel.tsx) renders a procedural articulated Class-8 tractor + 53ft trailer assembly. It can be swapped for a client-supplied GLB asset via `useGLTF` inside the same component.
