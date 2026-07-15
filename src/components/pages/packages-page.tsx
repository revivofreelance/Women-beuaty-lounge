"use client";

import { packages } from "@/lib/salon-data";
import { getImage } from "@/lib/salon-images";
import { useSalonStore } from "@/lib/store";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarHeart, CheckCircle2, ArrowRight, Clock, Gift } from "lucide-react";
import { cn } from "@/lib/utils";

export function PackagesPage() {
  const { navigate, openBooking } = useSalonStore();

  return (
    <div>
      <PageHero
        eyebrow="Beauty packages"
        title="Curated bundles, real savings"
        description="Our most-loved service combinations — for brides, party prep, monthly maintenance and total relaxation. Save up to 26%."
        imageKey="spa"
        imageIndex={1}
      >
        <Button onClick={() => openBooking()} className="rounded-full bg-primary"><CalendarHeart className="mr-2 h-4 w-4" /> Book a package</Button>
      </PageHero>

      <section className="bg-background py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {packages.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 80}>
                <Card className={cn("h-full overflow-hidden border-border/70 transition-shadow hover:shadow-lg", p.popular && "ring-2 ring-primary")}>
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img src={getImage(p.imageKey, p.imageIndex)} alt={p.name} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
                    <div className="absolute left-4 top-4 flex gap-2">
                      {p.popular && <Badge className="bg-primary text-primary-foreground">Most popular</Badge>}
                      <Badge className="bg-salon-gold text-foreground">Save {p.save}%</Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-background">
                      <h3 className="font-serif text-2xl font-semibold">{p.name}</h3>
                      <span className="flex items-center gap-1.5 text-sm"><Clock className="h-4 w-4" />{p.duration}</span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <p className="text-sm text-muted-foreground">{p.description}</p>
                    <ul className="mt-4 space-y-2">
                      {p.services.map((s) => (
                        <li key={s} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                          <span className="text-foreground/85">{s}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex items-end justify-between border-t border-border/60 pt-4">
                      <div>
                        <span className="text-xs text-muted-foreground line-through">₹{p.originalPrice}</span>
                        <p className="font-serif text-3xl font-bold text-primary">₹{p.price}</p>
                        <span className="text-xs font-medium text-green-600">You save ₹{p.originalPrice - p.price}</span>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Button onClick={() => openBooking({ service: p.slug })} className="rounded-full bg-primary">
                          <CalendarHeart className="mr-1.5 h-4 w-4" /> Book
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>

          {/* Gift card banner */}
          <Reveal>
            <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-3xl bg-foreground p-8 text-background sm:p-10 md:flex-row">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-salon-gold text-foreground"><Gift className="h-7 w-7" /></span>
                <div>
                  <h3 className="font-serif text-2xl font-semibold">Gift a Lumière moment</h3>
                  <p className="mt-1 text-sm text-background/75">Gift cards available in any denomination — perfect for any occasion.</p>
                </div>
              </div>
              <Button onClick={() => navigate("contact")} className="rounded-full bg-background text-foreground hover:bg-background/90">
                Buy a gift card <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
