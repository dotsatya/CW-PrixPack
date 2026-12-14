"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { CirclePlay, Moon } from "pulsoicon-react";
import { DriverOnboardingLink } from "@/components/DriverOnboardingLink";
import heroTruckNightPhoto from "@/public/images/hero-truck-night.jpg";

const revealStyle = (delay: number, y: number, duration = 420) =>
  ({
    "--reveal-delay": `${delay}ms`,
    "--reveal-y": `${y}px`,
    "--reveal-duration": `${duration}ms`,
    "--reveal-scale": 1,
  }) as CSSProperties;

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-headline"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[1280px] pt-8 pb-12 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-8 sm:pt-12 sm:pb-16 lg:px-10 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: high headline, service intro, shipper qualification slot & CTAs */}
          <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-6">
            {/* Prominent prelaunch status indicator */}
            <div
              style={revealStyle(0, 0, 300)}
              className="pp-hero-reveal inline-flex w-fit items-center gap-2.5 rounded-full border border-signal-bright/35 bg-surface-2 px-3.5 py-1.5"
            >
              <span className="relative flex size-2" aria-hidden="true">
                <span className="pp-live-ring absolute inline-flex size-full rounded-full bg-signal-bright" />
                <span className="relative inline-flex size-2 rounded-full bg-signal" />
              </span>
              <span className="text-xs font-medium tracking-[0.01em] text-foreground">
                Coming soon - not live yet
              </span>
            </div>

            {/* Strong two-line headline */}
            <h1
              id="hero-headline"
              style={revealStyle(40, 10, 420)}
              className="pp-hero-reveal font-display text-[2.35rem] font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-[3.125rem] lg:text-[3.625rem]"
            >
              From anytime
              <span className="block text-signal-bright">to anyplace.</span>
            </h1>

            {/* Clearer shared service introduction */}
            <p
              style={revealStyle(80, 10, 420)}
              className="pp-hero-reveal max-w-[54ch] text-base leading-[1.6] text-[#C8D1CB] sm:text-[1.0625rem]"
            >
              PrixPack connects shippers who need rush and after-hours package
              delivery with truck drivers already headed that way. Packages are
              picked up at a truck stop, carried along an existing route and
              handed off at a truck stop near the destination.
            </p>

            {/* Internal placeholder for client review only — do not invent questions or a live form */}
            <div
              style={revealStyle(120, 8, 400)}
              className="pp-hero-reveal rounded-xl border border-dashed border-signal-bright/30 bg-surface-1 px-4 py-3.5"
            >
              <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-signal-bright uppercase">
                Shipper qualification — internal placeholder
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Reserved area for client-supplied shipper qualification
                questions. No live form, fields, or submission flow is active
                during prelaunch review.
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div
              style={revealStyle(160, 8, 400)}
              className="pp-hero-reveal flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
            >
              <DriverOnboardingLink
                variant="primary"
                className="min-h-[48px] w-full sm:w-auto"
              />

              <a
                href="#how-it-works"
                className="pp-pressable inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-surface-1 px-6 text-sm font-medium text-foreground transition-colors hover:border-signal-bright/45 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-bright sm:w-auto"
              >
                <CirclePlay
                  className="size-4 text-signal-bright"
                  aria-hidden="true"
                />
                <span>See how it works</span>
              </a>
            </div>

            {/* PrixTrip brand association */}
            <div
              style={revealStyle(200, 0, 360)}
              className="pp-hero-reveal flex items-center gap-2.5 text-sm text-muted-foreground"
            >
              <span>
                From the team behind{" "}
                <strong className="font-semibold text-foreground underline decoration-signal decoration-2 underline-offset-4">
                  PrixTrip
                </strong>
                , the free trucker app.
              </span>
            </div>
          </div>

          {/* Right column: brightened, clearly recognizable truck/driver/package photograph */}
          <div
            style={revealStyle(140, 10, 440)}
            className="pp-hero-reveal lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-border bg-surface-1">
              <div className="relative aspect-[4/3] w-full sm:aspect-[16/11] lg:aspect-[5/4]">
                <Image
                  src={heroTruckNightPhoto}
                  alt="Truck driver holding a delivery package beside a semi-truck at a well-lit truck stop at night"
                  fill
                  priority
                  placeholder="blur"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover object-[68%_38%] brightness-[1.22] contrast-[1.06]"
                />
                {/* Gentle bottom-only gradient so the truck, driver & package remain bright and clear */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080A09]/85 via-[#080A09]/35 to-transparent"
                />
              </div>

              {/* Conditional after-7pm example (not a delivery guarantee) */}
              <div className="border-t border-border bg-[#0A0E0C]/95 px-4 py-3.5 sm:absolute sm:inset-x-4 sm:bottom-4 sm:rounded-xl sm:border sm:border-white/15 sm:bg-[#080A09]/82 sm:backdrop-blur-md">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-signal-bright/30 bg-signal/15 text-signal-bright">
                    <Moon animated={false} className="size-4" aria-hidden="true" />
                  </span>
                  <p className="font-display text-sm font-medium leading-snug text-foreground sm:text-[0.9375rem]">
                    Handed off after 7pm?{" "}
                    <span className="text-signal-bright">
                      It can start moving that same night.
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
