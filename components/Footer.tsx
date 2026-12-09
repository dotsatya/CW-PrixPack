import Link from "next/link";
import { NAV_LINKS } from "@/lib/prixpack-config";
import { BrandMark } from "@/components/BrandMark";
import { DriverOnboardingLink } from "@/components/DriverOnboardingLink";
import { Reveal } from "@/components/Reveal";

export function Footer() {
  return (
    <footer className="bg-surface-1/60">
      {/* Closing prelaunch driver callout */}
      <div className="border-b border-border">
        <Reveal
          y={12}
          duration={0.44}
          className="mx-auto flex max-w-[1520px] flex-col items-stretch justify-between gap-5 px-4 py-10 sm:flex-row sm:items-center sm:gap-6 sm:px-8 sm:py-14 lg:px-12"
        >
          <div className="max-w-xl">
            <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
              Want first access when corridors open?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Join the prelaunch driver list to hear first when regional after-hours
              handoffs launch.
            </p>
          </div>
          <DriverOnboardingLink
            variant="primary"
            className="min-h-[48px] w-full sm:w-auto"
          />
        </Reveal>
      </div>

      {/* Footer metadata */}
      <div className="mx-auto flex max-w-[1520px] flex-col gap-5 px-4 pt-8 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-1.5">
          <Link
            href="/"
            className="inline-flex min-h-[40px] w-fit items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-bright"
          >
            <BrandMark />
            <span className="font-display text-base font-semibold tracking-[-0.02em] text-foreground">
              PrixPack
            </span>

          </Link>
          <p className="text-xs leading-relaxed text-muted-foreground">
            From the team behind PrixTrip, the free trucker app. Coming soon - not live yet.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[40px] items-center text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
