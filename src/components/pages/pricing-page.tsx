"use client";

import { services, serviceCategories, packages, offers } from "@/lib/salon-data";
import { getImage } from "@/lib/salon-images";
import { useSalonStore } from "@/lib/store";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarHeart, ArrowRight, Clock, ShieldCheck, Gift, Tag, Sparkles } from "lucide-react";

export function PricingPage() {
  const { navigate, openBooking } = useSalonStore();

  return (
    <div>
      <PageHero
        eyebrow="Transparent pricing"
        title="Clear prices, no surprises"
        description="Our à la carte pricing by category. Prices shown are starting prices — your stylist confirms the exact cost after a free consultation."
        imageKey="salonReception"
        imageIndex={0}
      >
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => openBooking()} className="rounded-full bg-primary"><CalendarHeart className="mr-2 h-4 w-4" /> Book now</Button>
          <Button onClick={() => navigate("packages")} variant="outline" className="rounded-full border-background/30 bg-background/10 text-background backdrop-blur-sm hover:bg-background/20 hover:text-background">View packages</Button>
        </div>
      </PageHero>

      {/* Trust strip */}
      <section className="border-b border-border/60 bg-background py-6">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            { icon: ShieldCheck, title: "No hidden costs", desc: "Approve before we begin" },
            { icon: Tag, title: "Student 15% off", desc: "Mon–Thu, valid ID" },
            { icon: Gift, title: "Package savings", desc: "Up to 26% off" },
            { icon: Sparkles, title: "Membership perks", desc: "From ₹1,499/mo" },
          ].map((f) => (
            <div key={f.title} className="flex items-center gap-3">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><f.icon className="h-5 w-5" /></span>
              <div>
                <p className="text-sm font-semibold">{f.title}</p>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing tables by category */}
      <section className="bg-background py-14 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {serviceCategories.map((cat) => {
            const catServices = services.filter((s) => s.category === cat.name);
            if (catServices.length === 0) return null;
            return (
              <div key={cat.name}>
                <Reveal>
                  <div className="flex items-end justify-between border-b border-border pb-4">
                    <div>
                      <h2 className="font-serif text-2xl font-semibold sm:text-3xl">{cat.name}</h2>
                      <p className="mt-1 text-sm text-muted-foreground">{cat.blurb}</p>
                    </div>
                    <span className="text-sm text-muted-foreground">{catServices.length} services</span>
                  </div>
                </Reveal>
                <div className="mt-5 overflow-hidden rounded-2xl border border-border/70">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-secondary/60 text-xs uppercase tracking-wider text-muted-foreground">
                      <tr>
                        <th className="px-5 py-3 font-medium">Service</th>
                        <th className="hidden px-5 py-3 font-medium sm:table-cell">Duration</th>
                        <th className="px-5 py-3 text-right font-medium">Starting price</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {catServices.map((s) => (
                        <tr key={s.slug} className="group cursor-pointer transition-colors hover:bg-secondary/40" onClick={() => navigate("service-detail", { serviceSlug: s.slug })}>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <img src={getImage(s.imageKey, 0)} alt={s.name} className="hidden h-12 w-16 rounded-lg object-cover sm:block" />
                              <div>
                                <p className="font-semibold text-foreground group-hover:text-primary">{s.name}{s.popular && <Badge className="ml-2 bg-salon-gold text-xs text-foreground">Popular</Badge>}</p>
                                <p className="line-clamp-1 text-xs text-muted-foreground">{s.shortDescription}</p>
                              </div>
                            </div>
                          </td>
                          <td className="hidden px-5 py-4 text-muted-foreground sm:table-cell">
                            <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{s.duration}</span>
                          </td>
                          <td className="px-5 py-4 text-right">
                            <span className="text-xs text-muted-foreground">from</span>{" "}
                            <span className="font-serif text-lg font-semibold text-primary">₹{s.startingPrice}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}

          {/* Note */}
          <Reveal>
            <div className="rounded-2xl border border-dashed border-border bg-secondary/30 p-5 text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">A note on pricing</p>
              <p className="mt-1">Prices vary with hair length, density and stylist seniority. Your stylist confirms the exact price after a free consultation — you approve before any service begins. We accept cash, cards, UPI and bank transfers.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Packages teaser */}
      <section className="border-t border-border/60 bg-blush py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Save more" title="Bundle & save with packages" description="Combine services and save up to 26%. Perfect for brides, party prep and monthly self-care." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {packages.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <Card className="h-full overflow-hidden border-border/70">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={getImage(p.imageKey, p.imageIndex)} alt={p.name} className="h-full w-full object-cover" />
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-serif text-lg font-semibold">{p.name}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{p.description}</p>
                    <div className="mt-3 flex items-end justify-between">
                      <div>
                        <span className="text-xs text-muted-foreground line-through">₹{p.originalPrice}</span>
                        <p className="font-serif text-2xl font-bold text-primary">₹{p.price}</p>
                      </div>
                      <Badge className="bg-green-100 text-green-700">Save {p.save}%</Badge>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Button onClick={() => navigate("packages")} variant="outline" className="rounded-full">All packages <ArrowRight className="ml-2 h-4 w-4" /></Button>
          </div>
        </div>
      </section>
    </div>
  );
}
