"use client";

import { motion, useReducedMotion } from "motion/react";
import { Navigation, Package, Timer, Users } from "pulsoicon-react";
import { DriverOnboardingLink } from "@/components/DriverOnboardingLink";
import { REVEAL_EASE, Reveal } from "@/components/Reveal";

const BENEFIT_DELAYS = [0.04, 0.09, 0.135, 0.175] as const;

const DRIVER_BENEFITS = [
  {
    title: "Earn on routes you're already running.",
    description:
      "Put existing miles to work without adding a second trailer or chasing separate freight lanes.",
    Icon: Navigation,
  },
  {
    title: "Help move urgent packages.",
    description:
      "Carry rush and after-hours shipments between corridors where standard daytime carriers stop.",
    Icon: Package,
  },
  {
    title: "Flexible handoffs at truck stops.",
    description:
      "Coordinate pickups and drop-offs at truck stops along your highway path rather than residential streets.",
    Icon: Timer,
  },
  {
    title: "Join a new driver network.",
    description:
      "Get on the early driver list from the team behind PrixTrip, the free trucker app.",
    Icon: Users,
  },
] as const;

export function WhyDriveSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="why-drive"
      aria-labelledby="why-drive-heading"
      className="scroll-mt-20 overflow-x-clip border-b border-border"
    >
      <div className="mx-auto max-w-[1440px] py-12 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-8 sm:py-16 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal y={12} duration={0.44} className="lg:sticky lg:top-24">
              <h2
                id="why-drive-heading"
                className="font-display text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl"
              >
                Why drive with PrixPack
              </h2>
              <p className="mt-3 max-w-[46ch] text-[0.9375rem] leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
                Built around how drivers already operate on the road, with truck-stop
                handoffs that fit existing routes.
              </p>

              <div className="mt-6 flex flex-col items-stretch gap-2.5 sm:mt-7 sm:items-start sm:gap-3">
                <DriverOnboardingLink
                  variant="primary"
                  className="min-h-[48px] w-full sm:w-auto"
                />
                <p className="text-center text-xs text-muted-foreground sm:text-left">
                  From the team behind PrixTrip, the free trucker app.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-border border-y border-border md:grid md:grid-cols-2 md:gap-4 md:divide-y-0 md:border-y-0 lg:block lg:divide-y lg:border-y">
              {DRIVER_BENEFITS.map(({ title, description, Icon }, index) => (
                <motion.li
                  key={title}
                  data-icon-trigger=""
                  initial={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.2 : 0.4,
                    delay: shouldReduceMotion ? 0 : BENEFIT_DELAYS[index],
                    ease: REVEAL_EASE,
                  }}
                  className="group flex items-start gap-3.5 py-5 sm:gap-4 sm:py-5 md:rounded-2xl md:border md:border-border md:bg-surface-1/60 md:p-5 lg:gap-5 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:py-6"
                >
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-1 text-signal transition-colors duration-150 group-hover:border-signal/40 sm:size-10">
                    <Icon className="size-4 sm:size-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.0625rem] font-semibold leading-snug tracking-[-0.015em] text-foreground sm:text-lg">
                      {title}
                    </h3>
                    <p className="mt-1.5 max-w-[56ch] text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">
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
