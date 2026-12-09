"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/Reveal";

const FAQ_ITEMS = [
  {
    id: "live-status",
    question: "Is PrixPack live for shipping packages right now?",
    answer:
      "Not yet. PrixPack is in prelaunch while we build the early driver roster and finalize initial highway corridors. Package booking is not open on this page.",
  },
  {
    id: "after-7pm",
    question: "How can an after-7pm handoff start moving the same night?",
    answer:
      "Traditional parcel carriers shut down evening acceptance and hold freight until the next morning sort. Because long-haul and regional truck drivers already run overnight lanes, packages handed off at partnered truck stops after 7pm can connect with active night departures.",
  },
  {
    id: "handoff-locations",
    question: "Where do package handoffs take place?",
    answer:
      "Handoffs are designed around practical highway truck stops along active freight routes, so drivers do not have to detour into residential neighborhoods or tight city loading zones.",
  },
  {
    id: "prixtrip-relation",
    question: "What is the connection between PrixPack and PrixTrip?",
    answer:
      "PrixPack is built by the team behind PrixTrip, the free trucker app. Joining the driver list connects directly into our driver onboarding pipeline once corridor testing begins.",
  },
  {
    id: "shipper-questions",
    question: "Where can shippers submit freight or qualification details?",
    answer:
      "Shipper qualification questions will open directly on this page before pilot corridors launch.",
  },
] as const;

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-b border-border"
    >
      <div className="mx-auto max-w-[1520px] px-4 py-12 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          <Reveal y={12} duration={0.42} className="lg:col-span-4">
            <h2
              id="faq-heading"
              className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
            >
              Frequently asked questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Straight answers on prelaunch status, truck-stop handoffs, and
              how drivers join ahead of launch.
            </p>
          </Reveal>

          <Reveal y={14} delay={0.07} duration={0.46} className="lg:col-span-8">
            <Accordion
              defaultValue={["live-status"]}
              className="rounded-2xl border border-border bg-surface-1/80 px-4 sm:px-6"
            >
              {FAQ_ITEMS.map((item) => (
                <AccordionItem
                  key={item.id}
                  value={item.id}
                  className="border-border"
                >
                  <AccordionTrigger className="min-h-[52px] items-center py-4 text-left font-display text-[0.9375rem] font-medium leading-snug text-foreground hover:no-underline hover:text-signal-bright sm:py-5 sm:text-[1.0625rem]">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
