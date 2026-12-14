"use client";

import { Reveal } from "@/components/Reveal";

const PRELAUNCH_MILESTONES = [
  {
    title: "Building our driver network",
    description: "Connecting with interested drivers ahead of launch.",
  },
  {
    title: "Understanding shipper needs",
    description:
      "Learning where businesses need faster and after-hours delivery options.",
  },
  {
    title: "Preparing for launch",
    description:
      "Preparing the network for its initial package-delivery operations.",
  },
] as const;

export function WhatsComingSection() {
  return (
    <section
      id="whats-coming"
      aria-labelledby="whats-coming-heading"
      className="scroll-mt-20 border-b border-border bg-surface-1/35"
    >
      <div className="mx-auto max-w-[1280px] py-12 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-8 sm:py-16 lg:px-10 lg:py-22">
        <Reveal y={12} duration={0.42} className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.08em] text-signal-bright uppercase">
            Coming soon — not live yet
          </p>
          <h2
            id="whats-coming-heading"
            className="mt-2.5 font-display text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.025em] text-foreground sm:text-[2.125rem] lg:text-[2.375rem]"
          >
            What&apos;s coming
          </h2>
          <p className="mt-3 text-base leading-[1.6] text-muted-foreground sm:text-[1.0625rem]">
            We are preparing the early driver and shipper network ahead of
            launch.
          </p>
        </Reveal>

        <ol className="mt-8 grid grid-cols-1 divide-y divide-border border-y border-border md:mt-10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {PRELAUNCH_MILESTONES.map(({ title, description }, index) => (
            <Reveal
              key={title}
              y={10}
              delay={index * 0.05}
              duration={0.4}
              className="py-5 first:pt-4 last:pb-4 md:px-6 md:py-6 md:first:pl-0 md:last:pr-0"
            >
              <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-foreground sm:text-[1.1875rem]">
                {title}
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-[1.58] text-muted-foreground sm:text-base">
                {description}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
