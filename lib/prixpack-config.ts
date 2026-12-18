/**
 * PrixPack Prelaunch Configuration
 *
 * Centralizes navigation links, canonical site URL, brand metadata, and the
 * configurable driver onboarding destination so updating to the final PrixTrip
 * URL requires a single change.
 */

/**
 * TODO (Client Confirmation — Production Domain):
 * Set `NEXT_PUBLIC_SITE_URL` in `.env` / deployment environment once the
 * final production URL is confirmed. Defaults to `http://localhost:3000`
 * during prelaunch review so no unconfirmed domain is hardcoded.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "http://localhost:3000";

export const SITE_NAME = "PrixPack";

export const SITE_DESCRIPTION =
  "Rush and after-hours package movement via truck drivers with truck-stop handoffs. From the team behind PrixTrip, the free trucker app. Coming soon.";

export interface DriverOnboardingDestination {
  /** Target URL once confirmed, or `null` while prelaunch onboarding is unconnected. */
  href: string | null;
  /** Set to `true` when pointing to an external PrixTrip domain URL. */
  isExternal: boolean;
  /** Default CTA button copy. */
  label: string;
}

/**
 * TODO (Client Confirmation — Driver Onboarding URL / Flow):
 * Set `href` and `isExternal: true` once the exact PrixTrip driver
 * onboarding URL is confirmed.
 */
export const DRIVER_ONBOARDING_DESTINATION: DriverOnboardingDestination = {
  href: null,
  isExternal: false,
  label: "Join the driver list",
};

export const NAV_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Why drive", href: "#why-drive" },
  { label: "What's coming", href: "#whats-coming" },
  { label: "FAQ", href: "#faq" },
] as const;
