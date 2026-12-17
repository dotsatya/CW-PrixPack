"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export const REVEAL_EASE = [0.23, 1, 0.32, 1] as const;

interface RevealProps {
  children: ReactNode;
  as?: "div" | "li";
  className?: string;
  /** Offset in pixels before settling; ignored when `prefers-reduced-motion` is set. */
  y?: number;
  x?: number;
  scale?: number;
  delay?: number;
  duration?: number;
  /** `"mount"` animates immediately (above the fold); `"view"` animates on scroll into view. */
  trigger?: "mount" | "view";
  "data-icon-trigger"?: string;
}

/**
 * Resilient compositor-only reveal wrapper.
 * Renders visible in SSR HTML so content is never stuck at `opacity: 0` if JS
 * hydration is delayed or blocked (e.g. mobile LAN preview), and smoothly reveals
 * below-the-fold blocks as they enter the viewport.
 */
export function Reveal({
  children,
  as = "div",
  className,
  y = 12,
  x = 0,
  scale = 1,
  delay = 0,
  duration = 0.44,
  trigger = "view",
  "data-icon-trigger": dataIconTrigger,
}: RevealProps) {
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || trigger === "mount") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const rect = el.getBoundingClientRect();
    // Already inside or above the viewport on mount — keep immediately visible.
    if (rect.top < window.innerHeight * 0.96) return;

    const rafId = window.requestAnimationFrame(() => {
      setHidden(true);
    });

    const reveal = () => {
      setHidden(false);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            reveal();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px -16px 0px" }
    );

    observer.observe(el);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [trigger]);

  const Tag = as;

  const style: React.CSSProperties = hidden
    ? {
        opacity: 0,
        transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
        transition: `opacity ${duration}s cubic-bezier(0.23, 1, 0.32, 1) ${delay}s, transform ${duration}s cubic-bezier(0.23, 1, 0.32, 1) ${delay}s`,
      }
    : {
        opacity: 1,
        transform: "translate3d(0, 0, 0) scale(1)",
        transition: `opacity ${duration}s cubic-bezier(0.23, 1, 0.32, 1) ${delay}s, transform ${duration}s cubic-bezier(0.23, 1, 0.32, 1) ${delay}s`,
      };

  return (
    <Tag
      ref={ref}
      style={style}
      className={className}
      {...(dataIconTrigger !== undefined
        ? { "data-icon-trigger": dataIconTrigger }
        : {})}
    >
      {children}
    </Tag>
  );
}
