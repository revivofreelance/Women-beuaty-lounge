"use client";

import { faqs } from "@/lib/salon-data";
import { useSalonStore } from "@/lib/store";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CalendarHeart, Phone, HelpCircle, MessageCircle } from "lucide-react";
import { salonInfo } from "@/lib/salon-data";

const categories = Array.from(new Set(faqs.map((f) => f.category)));

export function FaqPage() {
  const { openBooking, navigate } = useSalonStore();

  return (
    <div>
      <PageHero
        eyebrow="Good to know"
        title="Frequently asked questions"
        description="Everything you need to know about booking, pricing, our services and policies. Can't find your answer? We're a call away."
        imageKey="salonReception"
        imageIndex={1}
      >
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => openBooking()} className="rounded-full bg-primary"><CalendarHeart className="mr-2 h-4 w-4" /> Book now</Button>
          <a href={`tel:${salonInfo.phoneRaw}`}>
            <Button variant="outline" className="rounded-full border-background/30 bg-background/10 text-background backdrop-blur-sm hover:bg-background/20 hover:text-background"><Phone className="mr-2 h-4 w-4" /> Call us</Button>
          </a>
        </div>
      </PageHero>

      <section className="bg-background py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {categories.map((cat) => (
            <div key={cat} className="mb-10">
              <Reveal>
                <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold">
                  <HelpCircle className="h-5 w-5 text-primary" /> {cat}
                </h2>
              </Reveal>
              <Accordion type="single" collapsible className="mt-4 space-y-2">
                {faqs.filter((f) => f.category === cat).map((f, i) => (
                  <AccordionItem key={`${cat}-${i}`} value={`${cat}-${i}`} className="overflow-hidden rounded-xl border border-border/70 bg-background px-5">
                    <AccordionTrigger className="text-left text-base font-medium hover:no-underline">{f.q}</AccordionTrigger>
                    <AccordionContent className="text-pretty text-sm leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}

          {/* Still have questions */}
          <Reveal>
            <div className="mt-12 rounded-3xl bg-foreground p-8 text-center text-background">
              <MessageCircle className="mx-auto h-10 w-10 text-salon-gold" />
              <h2 className="mt-4 font-serif text-2xl font-semibold">Still have questions?</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-background/75">Our front desk team is happy to help — call, WhatsApp or visit us in person.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button onClick={() => navigate("contact")} className="rounded-full bg-background text-foreground hover:bg-background/90">Contact us</Button>
                <a href={`https://wa.me/${salonInfo.whatsappRaw}`} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="rounded-full border-background/30 text-background hover:bg-background/10 hover:text-background">WhatsApp us</Button>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
