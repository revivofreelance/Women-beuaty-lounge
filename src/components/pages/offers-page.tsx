"use client";

import { offers } from "@/lib/salon-data";
import { getImage } from "@/lib/salon-images";
import { useSalonStore } from "@/lib/store";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarHeart, Copy, Check, Tag, ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function OffersPage() {
  const { navigate, openBooking } = useSalonStore();
  const [copied, setCopied] = useState<string | null>(null);

  const copyCode = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopied(code);
    toast.success("Code copied", { description: code });
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div>
      <PageHero
        eyebrow="Offers & promotions"
        title="Save on your next visit"
        description="Current promotions for new clients, students, brides and referrals. Stack member discounts for even more savings."
        imageKey="testimonial1"
        imageIndex={1}
      >
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => openBooking()} className="rounded-full bg-primary"><CalendarHeart className="mr-2 h-4 w-4" /> Book now</Button>
          <Button onClick={() => navigate("membership")} variant="outline" className="rounded-full border-background/30 bg-background/10 text-background backdrop-blur-sm hover:bg-background/20 hover:text-background">Membership perks</Button>
        </div>
      </PageHero>

      <section className="bg-background py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {offers.map((o, i) => (
              <Reveal key={o.id} delay={(i % 2) * 80}>
                <Card className="group h-full overflow-hidden border-border/70 transition-shadow hover:shadow-lg">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img src={getImage(o.imageKey, o.imageIndex)} alt={o.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-foreground/85 via-foreground/40 to-transparent" />
                    <div className="absolute left-5 top-5">
                      <Badge className="bg-salon-gold text-foreground">{o.badge}</Badge>
                    </div>
                    <div className="absolute bottom-5 left-5 right-5 text-background">
                      <p className="font-serif text-3xl font-bold">{o.discount}</p>
                      <h3 className="mt-1 font-serif text-xl font-semibold">{o.title}</h3>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <p className="text-sm text-foreground/80">{o.description}</p>
                    <p className="mt-3 text-xs text-muted-foreground">{o.validUntil}</p>
                    <div className="mt-4 flex items-center gap-2">
                      <div className="flex flex-1 items-center justify-between rounded-xl border border-dashed border-primary/40 bg-primary/5 px-4 py-2.5">
                        <span className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-muted-foreground"><Tag className="h-3.5 w-3.5" /> Code</span>
                        <code className="font-mono text-sm font-bold text-primary">{o.code}</code>
                      </div>
                      <Button onClick={() => copyCode(o.code)} size="icon" variant="outline" className="h-11 w-11 rounded-xl" aria-label="Copy code">
                        {copied === o.code ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                    <Button onClick={() => openBooking()} className="mt-4 w-full rounded-full bg-primary">
                      <CalendarHeart className="mr-2 h-4 w-4" /> Book with this offer
                    </Button>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>

          {/* Terms note */}
          <Reveal>
            <div className="mt-10 rounded-2xl border border-dashed border-border bg-secondary/30 p-5 text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">Offer terms</p>
              <p className="mt-1">Offers cannot be combined unless stated. Discounts apply to service price only, not products. Student discount requires valid ID. New-client offer applies to first visit only. Lumière reserves the right to modify or withdraw offers at any time.</p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
