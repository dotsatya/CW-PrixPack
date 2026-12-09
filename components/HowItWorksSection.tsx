"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Check, Package, Route } from "pulsoicon-react";
import { REVEAL_EASE, Reveal } from "@/components/Reveal";
import highwayNightPhoto from "@/public/images/highway-night.jpg";

const STEP_DELAYS = [0, 0.075, 0.14] as const;

const RELAY_STEPS = [
  {
    step: "1",
    title: "Drop at a Truck Stop",
    description:
      "Bring rush or evening packages to a partnered highway truck stop—even after 7pm.",
    Icon: Package,
  },
  {
    step: "2",
    title: "Driver Carries Overnight",
    description:
      "A verified driver already traveling that corridor accepts the handoff and rolls that night.",
    Icon: Route,
  },
  {
    step: "3",
    title: "Hand Off at Arrival",
    description:
      "Collected at the destination truck stop—built for urgent freight that cannot wait for morning.",
    Icon: Check,
  },
] as const;

export function HowItWorksSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative scroll-mt-20 overflow-hidden border-b border-border bg-background"
    >
      {/* Desktop left-anchored atmospheric night highway photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[46%] lg:block"
      >
        <Image
          src={highwayNightPhoto}
          alt=""
          fill
          sizes="46vw"
          className="object-cover object-[58%_85%] opacity-55 contrast-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060807] via-[#060807]/45 via-45% to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#060807]/65 via-70% to-[#060807]" />
      </div>

      <div className="relative mx-auto max-w-[1520px] px-4 py-12 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        {/* Mobile/tablet atmospheric highway strip */}
        <div
          aria-hidden="true"
          className="relative -mx-4 mb-6 h-36 overflow-hidden sm:-mx-8 sm:h-44 lg:hidden"
        >
          <Image
            src={highwayNightPhoto}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[52%_65%] opacity-70 contrast-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060807] via-transparent to-[#060807]" />
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial lead */}
          <Reveal y={12} duration={0.44} className="lg:col-span-5 lg:pb-12">
            <h2
              id="how-it-works-heading"
              className="font-display text-2xl font-semibold leading-[1.12] tracking-[-0.025em] text-foreground sm:text-3xl lg:text-[2.25rem]"
            >
              A simple process to get your packages{" "}
              <span className="text-signal-bright">moving.</span>
            </h2>
            <p className="mt-3 max-w-[44ch] text-[0.9375rem] leading-relaxed text-muted-foreground sm:text-base">
              From truck-stop drop-off to arrival handoff, PrixPack connects
              after-hours freight with drivers already running the lane.
            </p>
          </Reveal>

          {/* Right 3-step connected relay (vertical timeline on mobile, horizontal on md+) */}
          <div className="relative lg:col-span-7">
            {/* Mobile vertical connecting rail */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 bottom-8 left-4 w-px bg-gradient-to-b from-signal-bright/40 via-white/15 to-signal-bright/20 md:hidden"
            />

            {/* Desktop horizontal connecting line behind circular step numbers */}
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0.35 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.62, delay: 0.1, ease: REVEAL_EASE }}
              style={{ transformOrigin: "left center" }}
              className="pointer-events-none absolute top-4 right-[16.5%] left-[16.5%] hidden h-px bg-gradient-to-r from-signal-bright/35 via-white/15 to-signal-bright/35 md:block"
            />

            <ol className="grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-6">
              {RELAY_STEPS.map(({ step, title, description, Icon }, index) => (
                <motion.li
                  key={step}
                  data-icon-trigger=""
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 14, scale: 0.985 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.2 : 0.42,
                    delay: shouldReduceMotion ? 0 : STEP_DELAYS[index],
                    ease: REVEAL_EASE,
                  }}
                  className="group relative flex flex-col items-start pl-12 text-left md:items-center md:pl-0 md:text-center"
                >
                  {/* Numbered circular green step badge */}
                  <span className="absolute top-0 left-0 z-10 flex size-8 items-center justify-center rounded-full border border-signal-bright/45 bg-[#090F0B] font-mono text-xs font-semibold tabular-nums text-signal-bright shadow-[0_0_0_4px_#060807] md:relative">
                    {step}
                  </span>

                  {/* Outlined emerald icon */}
                  <span className="flex size-11 items-center justify-center rounded-2xl border border-signal-bright/25 bg-surface-1/90 text-signal-bright transition-colors duration-150 group-hover:border-signal-bright/45 md:mt-5 md:size-12">
                    <Icon className="size-5 md:size-6" aria-hidden="true" />
                  </span>

                  <h3 className="mt-3 font-display text-lg font-semibold tracking-[-0.015em] text-foreground md:mt-4">
                    {title}
                  </h3>
                  <p className="mt-1.5 max-w-[34ch] text-sm leading-relaxed text-muted-foreground md:mt-2 md:max-w-[30ch]">
                    {description}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
