"use client";

import { Reveal } from "@/components/Reveal";

export function WhatsComingSection() {
  return (
    <section
      id="whats-coming"
      aria-labelledby="whats-coming-heading"
      className="scroll-mt-20 border-b border-border bg-surface-1/40"
    >
      <div className="mx-auto max-w-[1440px] py-12 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-8 sm:py-16 lg:px-12 lg:py-24">
        <Reveal
          y={12}
          duration={0.44}
          className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-start lg:gap-16"
        >
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-1 px-3 py-1">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
              <span className="font-mono text-[11px] tracking-[0.06em] text-muted-foreground uppercase">
                Prelaunch
              </span>
            </div>

            <h2
              id="whats-coming-heading"
              className="mt-4 font-display text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl"
            >
              What&apos;s coming
            </h2>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-surface-1 p-5 sm:p-7 lg:p-8">
              <p className="font-display text-lg font-medium leading-snug tracking-[-0.015em] text-foreground sm:text-2xl">
                PrixPack is coming soon — not live yet.
              </p>
              <p className="mt-3 max-w-[60ch] text-[0.9375rem] leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
                We are preparing the early driver network ahead of launch so rush
                and after-hours packages can move between truck stops with drivers
                who are already headed that way.
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                Launch timing, regional availability, and shipper onboarding details
                will be shared once confirmed.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
