"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check } from "pulsoicon-react";
import {
  JOURNEY_STAGES,
  type JourneyStageId,
  getJourneyStageIndex,
} from "@/components/journey3d/journeyPath";
import highwayNightPhoto from "@/public/images/highway-night.jpg";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LazyJourneySceneCanvas = dynamic(
  () =>
    import("@/components/journey3d/JourneySceneCanvas").then(
      (mod) => mod.JourneySceneCanvas
    ),
  { ssr: false }
);

/**
 * Scroll-driven 3D Truck Journey (`#how-it-works`).
 * Uses native document scrolling over a 420vh sticky runway with GSAP ScrollTrigger
 * (no scroll-jacking), lazy WebGL mounting, viewport pause, mobile simplification,
 * and automatic static fallback for `prefers-reduced-motion` or WebGL failure.
 */
export function HowItWorksJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  const [shouldMount3D, setShouldMount3D] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [activeStage, setActiveStage] = useState<JourneyStageId>(0);
  const [isMobile, setIsMobile] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  // Detect mobile viewport & prefers-reduced-motion cleanly on client
  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncPreferences = () => {
      setIsMobile(mobileQuery.matches);
      setReduceMotion(motionQuery.matches);
    };

    syncPreferences();
    mobileQuery.addEventListener("change", syncPreferences);
    motionQuery.addEventListener("change", syncPreferences);

    return () => {
      mobileQuery.removeEventListener("change", syncPreferences);
      motionQuery.removeEventListener("change", syncPreferences);
    };
  }, []);

  // Lazy-mount 3D canvas as user nears section; pause R3F loop when scrolled away
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mountObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount3D(true);
          mountObserver.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.01 }
    );

    mountObserver.observe(section);
    activeObserver.observe(section);

    return () => {
      mountObserver.disconnect();
      activeObserver.disconnect();
    };
  }, []);

  // Drive scroll progress smoothly via GSAP ScrollTrigger without hijacking native scroll
  useGSAP(
    () => {
      if (reduceMotion || webglFailed || !trackRef.current) return;

      const trigger = ScrollTrigger.create({
        trigger: trackRef.current,
        start: "top 64px",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${self.progress})`;
          }
          const nextStage = getJourneyStageIndex(self.progress);
          setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
        },
      });

      return () => {
        trigger.kill();
      };
    },
    { scope: trackRef, dependencies: [reduceMotion, webglFailed] }
  );

  const jumpToStage = (stage: (typeof JOURNEY_STAGES)[number]) => {
    if (reduceMotion || webglFailed || !trackRef.current) {
      setActiveStage(stage.id);
      return;
    }
    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, rect.height - (window.innerHeight - 64));
    const targetY = trackTop - 64 + scrollable * stage.scrollTarget;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const currentStage = JOURNEY_STAGES[activeStage];
  const useStaticFallback = reduceMotion || webglFailed;

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative scroll-mt-16 border-b border-border bg-background"
    >
      {/* Section introduction */}
      <div className="mx-auto max-w-[1440px] px-4 pt-14 pb-8 sm:px-8 sm:pt-20 sm:pb-10 lg:px-12">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="how-it-works-heading"
              className="font-display text-2xl font-semibold leading-[1.12] tracking-[-0.025em] text-foreground sm:text-4xl"
            >
              How it works along the route
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Scroll to follow a package from truck-stop handoff to arrival at
              the other end of the corridor.
            </p>
          </div>
          <p className="font-mono text-xs tracking-[0.06em] text-muted-foreground uppercase">
            {useStaticFallback
              ? "Interactive route overview"
              : "Scroll-driven 3D corridor"}
          </p>
        </div>
      </div>

      {useStaticFallback ? (
        /* Reduced-motion / non-WebGL static interactive stepper fallback */
        <div className="mx-auto max-w-[1440px] px-4 pb-16 sm:px-8 sm:pb-24 lg:px-12">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface-1">
            <div className="relative aspect-[16/9] w-full sm:aspect-[21/9]">
              <Image
                src={highwayNightPhoto}
                alt="Night highway freight corridor between truck stops"
                fill
                sizes="100vw"
                className="object-cover object-[50%_62%] opacity-80"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080A09] via-[#080A09]/35 to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-8 sm:bottom-8">
                <div className="max-w-xl rounded-xl border border-border bg-[#080A09]/90 p-5">
                  <div className="flex items-center gap-2.5">
                    {currentStage.isFinal ? (
                      <span className="flex size-6 items-center justify-center rounded-full bg-signal/15 text-signal">
                        <Check animated={false} className="size-3.5" aria-hidden="true" />
                      </span>
                    ) : null}
                    <p className="font-display text-lg font-semibold text-foreground sm:text-xl">
                      {currentStage.title}
                    </p>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {currentStage.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-px border-t border-border bg-border sm:grid-cols-5">
              {JOURNEY_STAGES.map((stage) => {
                const isSelected = stage.id === activeStage;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => jumpToStage(stage)}
                    className={cn(
                      "pp-pressable flex min-h-[56px] flex-col items-start justify-center gap-1 bg-surface-1 px-4 py-3 text-left transition-colors",
                      isSelected ? "bg-surface-2" : "hover:bg-surface-2/60"
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-[11px] uppercase",
                        isSelected ? "text-signal" : "text-muted-foreground"
                      )}
                    >
                      {stage.id === 0
                        ? "Arrival"
                        : stage.id === 4
                          ? "Delivered"
                          : `Step 0${stage.id}`}
                    </span>
                    <span className="line-clamp-1 text-xs font-medium text-foreground">
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Scroll-driven sticky 3D journey runway */
        <div
          ref={trackRef}
          className="relative h-[360vh] md:h-[430vh]"
        >
          <div className="sticky top-16 h-[calc(100dvh-4rem)] w-full overflow-hidden border-t border-border bg-[#080A09]">
            {/* Poster image stays visible underneath while WebGL chunk loads */}
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 transition-opacity duration-500",
                shouldMount3D ? "opacity-25" : "opacity-80"
              )}
            >
              <Image
                src={highwayNightPhoto}
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center opacity-50"
              />
            </div>

            {/* Lazy-mounted Three.js / R3F Scene */}
            {shouldMount3D ? (
              <div className="absolute inset-0">
                <LazyJourneySceneCanvas
                  progressRef={progressRef}
                  isActive={isVisible}
                  isMobile={isMobile}
                  onWebGLError={() => setWebglFailed(true)}
                />
              </div>
            ) : null}

            {/* Top & bottom subtle readable edge scrims (does not block scroll) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#080A09]/85 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#080A09]/95 via-[#080A09]/55 to-transparent"
            />

            {/* Minimal HUD Overlay */}
            <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-4 pt-5 pb-6 sm:px-8 sm:pt-7 sm:pb-8 lg:px-12">
              {/* Top step indicator bar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Route stages"
                  className="pointer-events-auto inline-flex flex-wrap items-center gap-1.5 rounded-full border border-border bg-[#080A09]/80 p-1 backdrop-blur-sm"
                >
                  {JOURNEY_STAGES.map((stage) => {
                    const active = stage.id === activeStage;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => jumpToStage(stage)}
                        className={cn(
                          "pp-pressable min-h-[34px] rounded-full px-3 font-mono text-[11px] font-medium transition-colors",
                          active
                            ? "bg-signal/15 text-signal"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {stage.id === 0
                          ? "Arrive"
                          : stage.id === 4
                            ? "Complete"
                            : `0${stage.id}`}
                      </button>
                    );
                  })}
                </div>

                <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
                  Scroll to advance route
                </span>
              </div>

              {/* Bottom editorial caption + restrained green progress rail */}
              <div className="flex flex-col gap-4">
                <div className="max-w-xl rounded-xl border border-border bg-[#080A09]/84 px-5 py-4 backdrop-blur-sm sm:px-6 sm:py-5">
                  <div className="flex items-center gap-2.5">
                    {currentStage.isFinal ? (
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-signal/35 bg-signal/15 text-signal">
                        <Check className="size-3.5" aria-hidden="true" />
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="size-2 shrink-0 rounded-full bg-signal"
                      />
                    )}
                    <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-foreground sm:text-xl">
                      {currentStage.title}
                    </h3>
                  </div>

                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">
                    {currentStage.description}
                  </p>
                </div>

                {/* Hairline route progress bar (mutated directly by ScrollTrigger) */}
                <div
                  aria-hidden="true"
                  className="h-0.5 w-full overflow-hidden rounded-full bg-white/[0.08]"
                >
                  <div
                    ref={progressBarRef}
                    style={{ transform: "scaleX(0)", transformOrigin: "left center" }}
                    className="h-full w-full bg-signal"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
