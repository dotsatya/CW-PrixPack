"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { CirclePlay, Moon, ShieldCheck, Truck, Users, Zap } from "pulsoicon-react";
import { DriverOnboardingLink } from "@/components/DriverOnboardingLink";
import heroTruckNightPhoto from "@/public/images/hero-truck-night.jpg";

const revealStyle = (delay: number, y: number, duration = 440, scale = 1) =>
  ({
    "--reveal-delay": `${delay}ms`,
    "--reveal-y": `${y}px`,
    "--reveal-duration": `${duration}ms`,
    "--reveal-scale": scale,
  }) as CSSProperties;

const HERO_PILLARS = [
  {
    title: "Fast & Flexible",
    subtitle: "After-hours & rush dispatch",
    Icon: Zap,
  },
  {
    title: "Truck-Stop Network",
    subtitle: "Drivers already on the move",
    Icon: Truck,
  },
  {
    title: "Reliable & Secure",
    subtitle: "Direct verified handoffs",
    Icon: ShieldCheck,
  },
  {
    title: "Built for Both Sides",
    subtitle: "For shippers and drivers",
    Icon: Users,
  },
] as const;

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-headline"
      className="relative overflow-hidden border-b border-border bg-background"
    >
      {/* Desktop full-bleed atmospheric night truck-stop photography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
      >
        <div className="relative ml-auto h-full w-[76%]">
          <Image
            src={heroTruckNightPhoto}
            alt=""
            fill
            priority
            placeholder="blur"
            sizes="76vw"
            className="object-cover object-[76%_42%] opacity-90 contrast-[1.08] brightness-[0.88]"
          />
        </div>

        {/* Seamless obsidian melt masks for left headline legibility and edge blending */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#060807] via-[#060807]/75 via-44% to-[#060807]/15" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060807]/70 via-transparent to-[#060807]" />
        <div className="absolute -top-24 left-0 h-80 w-1/2 bg-[radial-gradient(ellipse_70%_60%_at_25%_20%,rgba(34,197,94,0.12),transparent_75%)]" />
      </div>

      {/* Subtle overhead emerald radial glow for mobile/tablet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-20 h-64 bg-[radial-gradient(ellipse_85%_60%_at_50%_15%,rgba(34,197,94,0.13),transparent_72%)] lg:hidden"
      />

      {/* Main hero content + after-7pm night badge + 4-column feature strip */}
      <div className="relative mx-auto flex max-w-[1520px] flex-col gap-8 px-4 pt-6 pb-8 sm:gap-10 sm:px-8 sm:pt-10 sm:pb-12 lg:px-12 lg:pt-14 lg:pb-12">
        <div className="grid grid-cols-1 items-end gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Left column: positioned high in the composition */}
          <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-6">
            {/* Prelaunch status indicator */}
            <div
              style={revealStyle(0, 0, 320)}
              className="pp-hero-reveal inline-flex w-fit items-center gap-2.5 rounded-full border border-signal-bright/30 bg-surface-2/90 px-3.5 py-1.5 backdrop-blur-sm"
            >
              <span className="relative flex size-2" aria-hidden="true">
                <span className="pp-live-ring absolute inline-flex size-full rounded-full bg-signal-bright" />
                <span className="relative inline-flex size-2 rounded-full bg-signal" />
              </span>
              <span className="text-xs font-medium tracking-[0.01em] text-foreground">
                Coming soon - not live yet
              </span>
            </div>

            {/* Editorial/display headline — mobile-tuned scale, positioned high */}
            <h1
              id="hero-headline"
              style={revealStyle(40, 12, 480)}
              className="pp-hero-reveal font-display text-[2.15rem] font-semibold leading-[1.05] tracking-[-0.03em] text-balance text-foreground sm:text-[3rem] lg:text-[3.5rem]"
            >
              From anytime{" "}
              <span className="block text-signal-bright">to anyplace.</span>
            </h1>

            {/* Mount point: inject client-supplied shipper qualification questions here once supplied */}

            {/* Value proposition covering rush & after-hours via truck drivers + truck-stop handoffs */}
            <p
              style={revealStyle(100, 10, 440)}
              className="pp-hero-reveal max-w-[56ch] text-[0.9375rem] leading-[1.6] text-[#C5D0C9] sm:text-[1.0625rem]"
            >
              Rush and after-hours packages moving through active highway freight—handed
              off directly with verified truck drivers at truck stops, so urgent shipments
              keep rolling after traditional parcel cutoffs close.
            </p>

            {/* Primary & Secondary pill CTAs: full-width stack on phones for thumb comfort */}
            <div
              style={revealStyle(150, 8, 400)}
              className="pp-hero-reveal flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
            >
              <DriverOnboardingLink
                variant="primary"
                className="min-h-[48px] w-full sm:w-auto"
              />

              <a
                href="#how-it-works"
                className="pp-pressable group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 text-sm font-medium text-foreground backdrop-blur-sm active:bg-white/[0.09] hover:border-signal-bright/45 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-bright sm:w-auto"
              >
                <CirclePlay
                  className="size-4 text-signal-bright transition-colors"
                  aria-hidden="true"
                />
                <span>See how it works</span>
              </a>
            </div>

            {/* PrixTrip attribution */}
            <div
              style={revealStyle(190, 0, 360)}
              className="pp-hero-reveal flex items-center gap-2.5 pt-0.5 text-[0.8125rem] text-muted-foreground sm:pt-1 sm:text-sm"
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-white/10 bg-surface-2/80 text-signal-bright">
                <Truck className="size-3.5" aria-hidden="true" />
              </span>
              <span>From the team behind PrixTrip, the free trucker app.</span>
            </div>
          </div>

          {/* Mobile & Tablet crisp framed photo + frosted-glass badge (hidden on desktop where full-bleed photo shows) */}
          <div
            style={revealStyle(180, 10, 460)}
            className="pp-hero-reveal lg:hidden"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface-1 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.85)]">
              <div className="relative aspect-[16/10] w-full sm:aspect-[16/9]">
                <Image
                  src={heroTruckNightPhoto}
                  alt="Semi-truck and driver with a parcel under lit truck-stop lights at night"
                  fill
                  priority
                  placeholder="blur"
                  sizes="100vw"
                  className="object-cover object-[76%_42%] contrast-[1.06] brightness-[0.92]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050806]/85 via-[#050806]/15 to-transparent"
                />
              </div>
              <div className="pointer-events-none relative -mt-12 px-3 pb-3 select-none sm:absolute sm:inset-x-4 sm:bottom-4 sm:mt-0 sm:p-0">
                <div className="flex items-start gap-3 rounded-xl border border-white/15 bg-[#070B09]/80 px-3.5 py-3 backdrop-blur-md shadow-[0_12px_32px_-10px_rgba(0,0,0,0.85)] sm:px-4 sm:py-3.5">
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-signal-bright/30 bg-signal/15 text-signal-bright">
                    <Moon animated={false} className="size-4" aria-hidden="true" />
                  </span>
                  <p className="font-display text-[0.875rem] font-medium leading-snug tracking-[-0.01em] text-foreground sm:text-[0.9375rem]">
                    Handed off after 7pm?{" "}
                    <span className="text-signal-bright">
                      It can start moving that same night.
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop right bottom-anchored frosted-glass after-7pm badge over open night asphalt */}
          <div className="hidden lg:col-span-6 lg:flex lg:justify-end">
            <div
              style={revealStyle(210, 10, 460)}
              className="pp-hero-reveal pointer-events-none max-w-md select-none"
            >
              <div className="flex items-start gap-3 rounded-xl border border-white/15 bg-[#070B09]/72 px-4 py-3.5 backdrop-blur-md shadow-[0_14px_36px_-12px_rgba(0,0,0,0.85)]">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-signal-bright/30 bg-signal/15 text-signal-bright">
                  <Moon animated={false} className="size-4" aria-hidden="true" />
                </span>
                <p className="font-display text-sm font-medium leading-snug tracking-[-0.01em] text-foreground sm:text-[0.9375rem]">
                  Handed off after 7pm?{" "}
                  <span className="text-signal-bright">
                    It can start moving that same night.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Docked 4-column feature strip: 2x2 grid on phones/tablets, 4-col bar on desktop */}
        <div
          style={revealStyle(240, 12, 480)}
          className="pp-hero-reveal overflow-hidden rounded-2xl border border-white/10 bg-[#0B100D]/88 backdrop-blur-md shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)]"
        >
          <ul className="grid grid-cols-1 gap-px bg-white/[0.08] min-[400px]:grid-cols-2 lg:grid-cols-4">
            {HERO_PILLARS.map(({ title, subtitle, Icon }) => (
              <li
                key={title}
                data-icon-trigger=""
                className="flex flex-col items-start gap-2.5 bg-[#0B100D] px-4 py-4 sm:flex-row sm:items-center sm:gap-3.5 sm:px-6 sm:py-5"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-signal-bright/20 bg-signal/10 text-signal-bright sm:size-10">
                  <Icon className="size-4 sm:size-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-[0.875rem] font-semibold tracking-[-0.01em] text-foreground sm:text-sm">
                    {title}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                    {subtitle}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
