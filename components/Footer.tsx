import Link from "next/link";
import { NAV_LINKS } from "@/lib/prixpack-config";
import { BrandMark } from "@/components/BrandMark";
import { DriverOnboardingLink } from "@/components/DriverOnboardingLink";
import { Reveal } from "@/components/Reveal";

export function Footer() {
  return (
    <footer className="bg-surface-1/50">
      {/* Final CTA */}
      <div className="border-b border-border">
        <Reveal
          y={12}
          duration={0.44}
          className="mx-auto flex max-w-[1440px] flex-col items-stretch justify-between gap-5 py-12 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:flex-row sm:items-center sm:gap-6 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
        >
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
              Be part of the PrixPack network.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Join the prelaunch driver list ahead of corridor openings.
            </p>
          </div>
          <DriverOnboardingLink
            variant="primary"
            className="min-h-[48px] w-full sm:w-auto"
          />
        </Reveal>
      </div>

      {/* Footer branding & verified links */}
      <div className="mx-auto flex max-w-[1440px] flex-col gap-5 pt-8 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8 sm:py-10 lg:px-12">
        <div className="flex flex-col gap-1.5">
          <Link
            href="/"
            className="inline-flex min-h-[40px] w-fit items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            <BrandMark />
            <span className="font-display text-base font-semibold tracking-[-0.02em] text-foreground">
              PrixPack by PrixTrip
            </span>
          </Link>
          <p className="text-xs leading-relaxed text-muted-foreground">
            From the team behind PrixTrip, the free trucker app. Coming soon – not live yet.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-1 sm:gap-x-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
