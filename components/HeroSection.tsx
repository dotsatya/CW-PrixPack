"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowRight, CirclePlay, MapPin } from "pulsoicon-react";
import { DriverOnboardingLink } from "@/components/DriverOnboardingLink";
import heroTruckNightPhoto from "@/public/images/hero-truck-night.jpg";

const revealStyle = (delay: number, y: number, duration = 420) =>
  ({
    "--reveal-delay": `${delay}ms`,
    "--reveal-y": `${y}px`,
    "--reveal-duration": `${duration}ms`,
    "--reveal-scale": 1,
  }) as CSSProperties;

function AfterSevenBadge() {
  return (
    <div className="pointer-events-none inline-flex select-none items-center gap-3 rounded-2xl border border-white/15 bg-[#080A09]/78 px-3.5 py-2.5 backdrop-blur-md shadow-[0_14px_36px_-12px_rgba(0,0,0,0.85)] sm:px-4">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-signal/15 text-signal-bright">
        <MapPin animated={false} className="size-4" aria-hidden="true" />
      </span>
      <div className="min-w-0 text-left">
        <p className="font-display text-xs font-medium leading-tight text-foreground sm:text-[0.8125rem]">
          Handed off after 7pm?
        </p>
        <p className="mt-0.5 text-[11px] font-medium leading-tight text-signal-bright sm:text-xs">
          It can start moving that same night.
        </p>
      </div>
      <span
        aria-hidden="true"
        className="hidden size-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-foreground/80 sm:flex"
      >
        <ArrowRight animated={false} className="size-3.5" />
      </span>
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-headline"
      className="relative overflow-hidden border-b border-border bg-background"
    >
      {/* Desktop branded PrixPack semi-truck & driver night photography aligned to site container */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-full max-w-[1280px] -translate-x-1/2 lg:block"
      >
        <Image
          src={heroTruckNightPhoto}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="object-cover object-[88%_52%] brightness-[1.24] contrast-[1.06]"
        />
        {/* Seamless obsidian edge fades aligning truck framing with left copy and right container edge */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080A09] via-[#080A09]/55 via-38% to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-l from-[#080A09] via-[#080A09]/35 via-8% to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080A09]/55 via-transparent to-[#080A09]/25" />
      </div>

      <div className="relative mx-auto max-w-[1280px] pt-8 pb-12 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-8 sm:pt-12 sm:pb-16 lg:px-10 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left column: high headline, service intro, shipper qualification slot & CTAs */}
          <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-6 lg:py-4">
            {/* Prominent prelaunch status indicator */}
            <div
              style={revealStyle(0, 0, 300)}
              className="pp-hero-reveal inline-flex w-fit items-center gap-2.5 rounded-full border border-signal-bright/35 bg-surface-2/90 px-3.5 py-1.5 backdrop-blur-sm"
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
              className="pp-hero-reveal rounded-xl border border-dashed border-signal-bright/30 bg-[#0A0E0C]/85 px-4 py-3.5 backdrop-blur-sm"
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
                className="pp-pressable inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[#0A0E0C]/80 px-6 text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:border-signal-bright/45 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-bright sm:w-auto"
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

          {/* Desktop top-right after-7pm badge floating in open night sky above the PrixPack truck */}
          <div
            style={revealStyle(160, 8, 420)}
            className="pp-hero-reveal hidden lg:col-span-6 lg:flex lg:justify-end lg:pt-1"
          >
            <AfterSevenBadge />
          </div>

          {/* Mobile & Tablet framed photo card with top-right after-7pm badge */}
          <div
            style={revealStyle(140, 10, 440)}
            className="pp-hero-reveal lg:hidden"
          >
            <div className="relative overflow-hidden rounded-2xl border border-border bg-surface-1">
              <div className="relative aspect-[16/10] w-full sm:aspect-[16/9]">
                <Image
                  src={heroTruckNightPhoto}
                  alt="Driver holding a package beside a black PrixPack semi-truck under lit truck-stop canopy lights at night"
                  fill
                  priority
                  placeholder="blur"
                  sizes="100vw"
                  className="object-cover object-[66%_52%] brightness-[1.24] contrast-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#080A09]/55 via-[#080A09]/15 to-transparent"
                />
              </div>

              <div className="absolute top-3 right-3 sm:top-4 sm:right-4">
                <AfterSevenBadge />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
