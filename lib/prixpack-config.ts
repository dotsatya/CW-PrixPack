/**
 * PrixPack Prelaunch Configuration
 *
 * Centralizes navigation links, brand metadata, and the configurable driver
 * onboarding destination so updating to the final PrixTrip onboarding URL
 * requires a single change.
 */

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
