"use client";

import SpotlightCard from "@/components/SpotlightCard";
import { CalendarClock, Layers, Zap } from "pulsoicon-react";
import { Reveal } from "@/components/Reveal";

const PHASE_DELAYS = [0, 0.065, 0.12] as const;

const ROADMAP_PHASES = [
  {
    status: "In progress",
    active: true,
    title: "Early driver roster & lane mapping",
    description:
      "Signing up interested drivers from the PrixTrip community and identifying the highest-frequency overnight highway corridors.",
    Icon: Zap,
  },
  {
    status: "Up next",
    active: false,
    title: "Shipper qualification rollout",
    description:
      "Opening shipper qualification on this page to match urgent after-hours shippers with active pilot corridors.",
    Icon: Layers,
  },
  {
    status: "Planned",
    active: false,
    title: "First after-hours handoff pilots",
    description:
      "Launching live truck-stop handoffs on initial night lanes with verified pickup and delivery confirmation.",
    Icon: CalendarClock,
  },
] as const;

export function WhatsComingSection() {
  return (
    <section
      id="whats-coming"
      aria-labelledby="whats-coming-heading"
      className="scroll-mt-20 border-b border-border bg-surface-1/40"
    >
      <div className="mx-auto max-w-[1520px] px-4 py-12 sm:px-8 sm:py-20 lg:px-12">
        <Reveal
          y={12}
          duration={0.44}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-xl">
            <h2
              id="whats-coming-heading"
              className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
            >
              What&apos;s coming
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              PrixPack is currently in prelaunch. Here is how we are sequencing the
              network before opening live package handoffs.
            </p>
          </div>

          <span className="w-fit rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-xs text-muted-foreground">
            Prelaunch roadmap
          </span>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {ROADMAP_PHASES.map(({ status, active, title, description, Icon }, index) => (
            <Reveal
              key={title}
              y={14}
              scale={0.985}
              delay={PHASE_DELAYS[index]}
              duration={0.42}
              className="flex"
            >
              <SpotlightCard
                theme="dark"
                spotlightColor="rgba(34, 197, 94, 0.22)"
                intensity={0.22}
                borderGlow={0.65}
                className="flex w-full flex-col justify-between gap-5 rounded-2xl p-6"
                style={
                  {
                    "--spotlight-card-surface": "#0E1411",
                    "--spotlight-card-border": active
                      ? "rgba(74, 222, 128, 0.28)"
                      : "rgba(212, 235, 220, 0.11)",
                    "--spotlight-card-shadow":
                      "0 18px 42px -24px rgba(0, 0, 0, 0.65)",
                  } as React.CSSProperties
                }
              >
                <div
                  data-icon-trigger=""
                  className="relative z-10 flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-9 items-center justify-center rounded-lg border border-border bg-surface-1 text-signal-bright">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span
                      className={
                        active
                          ? "rounded-full border border-signal-bright/30 bg-signal/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-signal-bright"
                          : "rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                      }
                    >
                      {status}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-foreground">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {description}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
