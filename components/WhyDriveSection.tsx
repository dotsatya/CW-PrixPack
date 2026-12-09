"use client";

import { motion, useReducedMotion } from "motion/react";
import { Bell, Navigation, ShieldCheck, Timer } from "pulsoicon-react";
import { DriverOnboardingLink } from "@/components/DriverOnboardingLink";
import { REVEAL_EASE, Reveal } from "@/components/Reveal";

const BENEFIT_DELAYS = [0.04, 0.095, 0.14, 0.175] as const;

const DRIVER_BENEFITS = [
  {
    title: "Earn on lanes you already run",
    description:
      "Turn unused cab or sleeper-berth space on active trips into supplemental income without taking on another trailer or dispatch hassle.",
    Icon: Navigation,
  },
  {
    title: "Truck-stop handoffs on your schedule",
    description:
      "Pickups and drop-offs happen at highway truck stops you already visit for fuel, scales, or rest breaks—not residential cul-de-sacs.",
    Icon: Timer,
  },
  {
    title: "Built by the PrixTrip team",
    description:
      "Created by the team behind PrixTrip, the free trucker app—shaped around real HOS rules, clear handoff verification, and roadside practicality.",
    Icon: ShieldCheck,
  },
  {
    title: "Priority access when corridors open",
    description:
      "Drivers on the prelaunch roster are invited first as regional after-hours lanes go live.",
    Icon: Bell,
  },
] as const;

export function WhyDriveSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="why-drive"
      aria-labelledby="why-drive-heading"
      className="scroll-mt-20 border-b border-border"
    >
      <div className="mx-auto max-w-[1520px] px-4 py-12 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal y={12} duration={0.44} className="lg:sticky lg:top-24">
              <h2
                id="why-drive-heading"
                className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
              >
                Why drive with PrixPack
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                You are already covering the highway miles overnight. PrixPack lets
                drivers turn existing routes into paid package handoffs without
                detouring off freight corridors.
              </p>

              <div className="mt-6 flex flex-col items-stretch gap-3 sm:items-start">
                <DriverOnboardingLink
                  variant="primary"
                  className="min-h-[48px] w-full sm:w-auto"
                />
                <p className="text-xs text-muted-foreground">
                  From the team behind PrixTrip, the free trucker app.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-border border-y border-border">
              {DRIVER_BENEFITS.map(({ title, description, Icon }, index) => (
                <motion.li
                  key={title}
                  data-icon-trigger=""
                  initial={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 14 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.2 : 0.4,
                    delay: shouldReduceMotion ? 0 : BENEFIT_DELAYS[index],
                    ease: REVEAL_EASE,
                  }}
                  className="group flex items-start gap-4 py-6 first:pt-5 last:pb-5 sm:gap-5"
                >
                  <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-2 text-signal-bright transition-colors duration-150 group-hover:border-signal-bright/35">
                    <Icon className="size-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-foreground">
                      {title}
                    </h3>
                    <p className="mt-1.5 max-w-[58ch] text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">
                      {description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
