"use client";

import { ArrowRight, MapPin, PackageCheck, Route, Truck } from "pulsoicon-react";
import { Reveal } from "@/components/Reveal";

const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "Drop off",
    description: "Shipper brings the package to a designated truck stop.",
    Icon: MapPin,
  },
  {
    number: "02",
    title: "Driver pickup",
    description: "A driver travelling in that direction accepts the package.",
    Icon: Truck,
  },
  {
    number: "03",
    title: "On the road",
    description: "The package travels along the driver's existing route.",
    Icon: Route,
  },
  {
    number: "04",
    title: "Final handoff",
    description: "The package is handed off at the destination truck stop.",
    Icon: PackageCheck,
  },
] as const;

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-20 border-b border-border bg-surface-1/35"
    >
      <div className="mx-auto max-w-[1280px] py-12 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-8 sm:py-16 lg:px-10 lg:py-22">
        <Reveal y={12} duration={0.4} className="max-w-2xl">
          <h2
            id="how-it-works-heading"
            className="font-display text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.025em] text-foreground sm:text-[2.125rem] lg:text-[2.375rem]"
          >
            How it works
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
            Four straightforward steps built around truck-stop handoffs along
            active highway routes.
          </p>
        </Reveal>

        <ol className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {HOW_IT_WORKS_STEPS.map(({ number, title, description, Icon }, idx) => (
            <Reveal
              key={number}
              y={12}
              delay={idx * 0.05}
              duration={0.4}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-surface-1 p-5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-signal-bright/25 bg-signal/10 text-signal-bright">
                    <Icon className="size-4.5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-medium tracking-[0.08em] text-muted-foreground">
                    {number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.015em] text-foreground sm:text-[1.1875rem]">
                  {title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-[1.55] text-muted-foreground">
                  {description}
                </p>
              </div>

              {idx < HOW_IT_WORKS_STEPS.length - 1 ? (
                <div
                  aria-hidden="true"
                  className="mt-5 hidden items-center text-signal/50 lg:flex"
                >
                  <ArrowRight animated={false} className="size-4" />
                </div>
              ) : null}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
