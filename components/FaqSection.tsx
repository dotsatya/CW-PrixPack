"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/Reveal";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Populate with client-supplied FAQ questions and answers once provided.
 * Kept empty during prelaunch so no unapproved answers are published.
 */
export const CLIENT_FAQ_ITEMS: readonly FaqItem[] = [];

interface FaqSectionProps {
  items?: readonly FaqItem[];
}

export function FaqSection({ items = CLIENT_FAQ_ITEMS }: FaqSectionProps) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-b border-border"
    >
      <div className="mx-auto max-w-[1440px] py-12 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-8 sm:py-16 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-16">
          <Reveal y={12} duration={0.42} className="lg:col-span-5">
            <h2
              id="faq-heading"
              className="font-display text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl"
            >
              FAQ
            </h2>
            <p className="mt-2.5 max-w-[44ch] text-[0.9375rem] leading-relaxed text-muted-foreground sm:mt-3 sm:text-base">
              Answers on how PrixPack works for drivers and shippers will be
              published here ahead of launch.
            </p>
          </Reveal>

          <Reveal y={14} delay={0.07} duration={0.46} className="lg:col-span-7">
            {items.length > 0 ? (
              <Accordion className="rounded-2xl border border-border bg-surface-1 px-4 sm:px-6">
                {items.map((item) => (
                  <AccordionItem
                    key={item.id}
                    value={item.id}
                    className="border-border"
                  >
                    <AccordionTrigger className="min-h-[52px] items-center py-4 text-left font-display text-[0.9375rem] font-medium leading-snug text-foreground hover:no-underline hover:text-signal sm:py-5 sm:text-[1.0625rem]">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            ) : (
              <div className="rounded-2xl border border-border bg-surface-1 p-5 sm:p-7 lg:p-8">
                <p className="font-mono text-xs tracking-[0.06em] text-signal-secondary uppercase">
                  Prelaunch FAQ
                </p>
                <p className="mt-2.5 text-base font-medium text-foreground">
                  Frequently asked questions will be added before launch.
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  This section is ready to display client-supplied questions and
                  answers as soon as they are finalized.
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
