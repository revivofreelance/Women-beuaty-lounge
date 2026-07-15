"use client";

import { membershipTiers } from "@/lib/salon-data";
import { useSalonStore } from "@/lib/store";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Crown, Sparkles, ArrowRight, CalendarHeart, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function MembershipPage() {
  const { openBooking } = useSalonStore();

  return (
    <div>
      <PageHero
        eyebrow="Lumière membership"
        title="Beauty that pays you back"
        description="Members enjoy up to 35% off every service, complimentary monthly treatments and priority booking. Cancel anytime — no lock-in."
        imageKey="ambiance"
        imageIndex={0}
      >
        <Button onClick={() => openBooking()} className="rounded-full bg-primary"><CalendarHeart className="mr-2 h-4 w-4" /> Join now</Button>
      </PageHero>

      {/* Tiers */}
      <section className="bg-background py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {membershipTiers.map((tier, i) => (
              <Reveal key={tier.name} delay={i * 100}>
                <Card className={cn("relative h-full overflow-hidden border-border/70 transition-shadow hover:shadow-xl", tier.popular && "ring-2 ring-primary")}>
                  {tier.popular && (
                    <div className="absolute right-0 top-0 bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground rounded-bl-xl">
                      Most popular
                    </div>
                  )}
                  <CardContent className="p-7">
                    <div className="flex items-center gap-2.5">
                      <span className={cn("flex h-11 w-11 items-center justify-center rounded-xl", tier.popular ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary")}>
                        {tier.name === "Élite" ? <Crown className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
                      </span>
                      <h3 className="font-serif text-2xl font-semibold">{tier.name}</h3>
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">{tier.tagline}</p>
                    <div className="mt-5 flex items-baseline gap-1">
                      <span className="font-serif text-4xl font-bold">₹{tier.price}</span>
                      <span className="text-sm text-muted-foreground">/{tier.period}</span>
                    </div>
                    <Button onClick={() => openBooking()} className={cn("mt-5 w-full rounded-full", tier.popular ? "bg-primary" : "")} variant={tier.popular ? "default" : "outline"}>
                      Choose {tier.name}
                    </Button>
                    <ul className="mt-6 space-y-3">
                      {tier.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                          <span className="text-foreground/85">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>

          {/* Why join */}
          <Reveal>
            <div className="mt-12 rounded-3xl bg-secondary/40 p-8">
              <h2 className="font-serif text-2xl font-semibold">Why members love Lumière</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-3">
                {[
                  { icon: Sparkles, title: "Consistent glow", desc: "Monthly treatments keep skin and hair in top condition year-round." },
                  { icon: ShieldCheck, title: "No lock-in", desc: "Pause or cancel anytime — your membership, your terms." },
                  { icon: Crown, title: "Priority everything", desc: "Jump the queue for peak slots, new services and your favourite stylist." },
                ].map((f) => (
                  <div key={f.title} className="rounded-2xl bg-background p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><f.icon className="h-5 w-5" /></span>
                    <h3 className="mt-3 font-semibold">{f.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl bg-foreground p-8 text-background sm:flex-row">
              <div>
                <h3 className="font-serif text-xl font-semibold">Not sure which plan suits you?</h3>
                <p className="mt-1 text-sm text-background/75">Talk to our team — we'll recommend the right tier based on your routine.</p>
              </div>
              <Button onClick={() => openBooking()} className="rounded-full bg-background text-foreground hover:bg-background/90">
                Book a consult <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
