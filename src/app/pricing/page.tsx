"use client";

import Link from "next/link";
import {
  services,
  serviceCategories,
  packages,
  stylistTiers,
} from "@/lib/salon-data";
import { getImage } from "@/lib/salon-images";
import { useSalonStore } from "@/lib/store";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CalendarHeart,
  ArrowRight,
  Clock,
  ShieldCheck,
  Gift,
  Tag,
  Sparkles,
  ChevronRight,
} from "lucide-react";

const trustItems = [
  {
    icon: ShieldCheck,
    title: "No hidden costs",
    desc: "Every price is published upfront — what you see is what you pay.",
  },
  {
    icon: Tag,
    title: "Student 15% off",
    desc: "Show a valid student ID Mon–Thu and save on most services.",
  },
  {
    icon: Gift,
    title: "Package savings",
    desc: "Bundles start from 22% off — see our curated packages.",
  },
  {
    icon: Sparkles,
    title: "Membership perks",
    desc: "Members enjoy up to 35% off plus complimentary treatments.",
  },
];

export default function PricingPage() {
  const { openBooking } = useSalonStore();
  const teaserPackages = packages.slice(0, 3);

  return (
    <div className="flex flex-col">
      <PageHero
        eyebrow="Transparent pricing"
        title="Clear prices, no surprises"
        description="À la carte pricing across every service, with four stylist seniority tiers so you can choose the experience that fits your budget. Every price you see is the price you pay."
        imageKey="salonReception"
        imageIndex={3}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button
            onClick={() => openBooking()}
            className="rounded-full bg-primary px-6 text-sm shadow-sm hover:bg-primary/90 hover:shadow-md"
          >
            <CalendarHeart className="mr-1.5 h-4 w-4" />
            Book now
          </Button>
          <Button
            asChild
            variant="outline"
            className="rounded-full border-background/40 bg-background/10 px-6 text-sm text-background backdrop-blur-sm hover:bg-background/20 hover:text-background"
          >
            <Link href="/packages">
              View packages
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </PageHero>

      {/* ============== TRUST STRIP ============== */}
      <section className="border-b border-border/60 bg-background py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {trustItems.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground leading-snug md:leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============== STYLIST TIER EXPLAINER ============== */}
      <section className="bg-background py-6 md:py-8 lg:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-8 text-center">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-salon-rose">
              <span className="h-px w-6 bg-salon-rose/50" />
              Stylist seniority
              <span className="h-px w-6 bg-salon-rose/50" />
            </span>
            <h2 className="mt-3 font-serif font-semibold tracking-tight text-foreground text-xl md:text-2xl lg:text-3xl">
              Pricing by stylist seniority
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-pretty text-sm text-muted-foreground sm:text-base leading-snug md:leading-relaxed">
              Each service has a starting price with a Junior stylist. As you
              move up the tiers, you&apos;re paying for experience, specialism
              and artistry. Pick the tier that suits the service and your
              budget.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stylistTiers.map((tier, i) => (
              <Reveal key={tier.tier} delay={i * 80}>
                <Card className="h-full border-border/70 bg-card hover:-translate-y-1 hover:shadow-md">
                  <CardContent className="flex h-full flex-col p-3 md:p-4 lg:p-5">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-xs font-bold text-primary">
                        {i + 1}
                      </span>
                      <Badge
                        variant="secondary"
                        className="rounded-full bg-secondary text-secondary-foreground"
                      >
                        Tier {i + 1}
                      </Badge>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-foreground">
                      {tier.tier}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-snug md:leading-relaxed">
                      {tier.description}
                    </p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============== PRICING TABLES BY CATEGORY ============== */}
      <section className="bg-background py-6 md:py-10 lg:py-14">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {serviceCategories.map((cat) => {
            const catServices = services.filter(
              (s) => s.category === cat.name
            );
            if (catServices.length === 0) return null;

            return (
              <Reveal key={cat.name}>
                <div>
                  {/* Category header */}
                  <div className="flex flex-col gap-2 border-b border-border/60 pb-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h3 className="font-serif font-semibold tracking-tight text-foreground text-lg md:text-xl lg:text-2xl">
                        {cat.name}
                      </h3>
                      <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                        {cat.description}
                      </p>
                    </div>
                    <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      {catServices.length}{" "}
                      {catServices.length === 1 ? "service" : "services"}
                    </span>
                  </div>

                  {/* Table */}
                  <div className="mt-5 overflow-hidden rounded-2xl border border-border/70 bg-card">
                    {/* Head */}
                    <div className="hidden grid-cols-[1fr_auto_auto] items-center gap-4 bg-secondary/60 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-secondary-foreground sm:grid">
                      <span>Service</span>
                      <span className="w-28 text-right">Duration</span>
                      <span className="w-28 text-right">Starting price</span>
                    </div>

                    {/* Rows */}
                    <ul className="divide-y divide-border/60">
                      {catServices.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}`}
                            className="group grid grid-cols-[1fr_auto] items-center gap-3 px-5 py-4 transition-colors hover:bg-secondary/40 sm:grid-cols-[1fr_auto_auto] sm:gap-4"
                          >
                            {/* Service cell */}
                            <div className="flex items-center gap-3">
                              <img
                                src={getImage(s.imageKey, 0)}
                                alt={s.name}
                                className="hidden h-12 w-16 shrink-0 rounded-lg object-cover sm:block"
                                loading="lazy"
                              />
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-semibold text-foreground transition-colors group-hover:text-primary">
                                    {s.name}
                                  </span>
                                  {s.popular && (
                                    <Badge className="rounded-full bg-primary px-2 py-0 text-[0.65rem] font-semibold uppercase tracking-wide text-primary-foreground">
                                      Popular
                                    </Badge>
                                  )}
                                </div>
                                <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                                  {s.shortDescription}
                                </p>
                              </div>
                            </div>

                            {/* Duration */}
                            <div className="hidden items-center justify-end gap-1.5 text-sm text-muted-foreground sm:flex sm:w-28">
                              <Clock className="h-3.5 w-3.5" />
                              <span className="text-right">{s.duration}</span>
                            </div>

                            {/* Price */}
                            <div className="flex flex-col items-end sm:w-28 sm:text-right">
                              <span className="text-[0.7rem] uppercase tracking-wide text-muted-foreground">
                                from
                              </span>
                              <span className="font-serif text-lg font-semibold text-primary">
                                ${s.startingPrice}
                              </span>
                              <span className="mt-1 inline-flex items-center text-[0.7rem] font-medium text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
                                View details
                                <ChevronRight className="h-3 w-3" />
                              </span>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ============== PRICING NOTE ============== */}
      <section className="bg-background pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-2xl border border-dashed border-border bg-secondary/30 p-4 md:p-5 lg:p-6">
              <h3 className="font-serif text-xl font-semibold text-foreground">
                A note on pricing
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-snug md:leading-relaxed">
                The starting prices shown above reflect a Junior stylist and
                standard hair length. Final pricing may vary based on hair
                length and density, the stylist seniority you select, and any
                add-ons or product upgrades chosen during your consultation.
                Your stylist will always confirm the exact total before
                beginning any service.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                <span className="font-medium uppercase tracking-[0.14em] text-foreground/70">
                  We accept
                </span>
                <span>Cash</span>
                <span aria-hidden="true">
                  &bull;
                </span>
                <span>All major cards</span>
                <span aria-hidden="true">
                  &bull;
                </span>
                <span>Apple Pay</span>
                <span aria-hidden="true">
                  &bull;
                </span>
                <span>Google Pay</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============== PACKAGES TEASER ============== */}
      <section className="border-t border-border/60 bg-blush py-6 md:py-10 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Save more"
            title="Bundle & save with packages"
            description="Our most popular services, thoughtfully bundled at member pricing — perfect for self-care or gifting."
          />

          <div className="mt-6 md:mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {teaserPackages.map((p, i) => (
              <Reveal key={p.slug} delay={i * 90}>
                <Card className="group h-full overflow-hidden border-border/70 bg-card hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={getImage(p.imageKey, p.imageIndex)}
                      alt={p.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 via-foreground/10 to-transparent" />
                    {p.popular && (
                      <Badge className="absolute left-3 top-3 rounded-full bg-primary px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wide text-primary-foreground">
                        Most popular
                      </Badge>
                    )}
                    <Badge className="absolute right-3 top-3 rounded-full bg-salon-gold px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-salon-espresso">
                      Save {p.save}%
                    </Badge>
                  </div>
                  <CardContent className="flex flex-col gap-3 p-3 md:p-4 lg:p-5">
                    <h4 className="font-serif text-xl font-semibold text-foreground">
                      {p.name}
                    </h4>
                    <p className="line-clamp-2 text-sm text-muted-foreground leading-snug md:leading-relaxed">
                      {p.description}
                    </p>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-sm text-muted-foreground line-through">
                        ${p.originalPrice}
                      </span>
                      <span className="font-serif font-bold text-primary text-lg md:text-xl lg:text-2xl">
                        ${p.price}
                      </span>
                      <Badge
                        variant="secondary"
                        className="ml-auto rounded-full bg-secondary text-secondary-foreground"
                      >
                        Save {p.save}%
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 md:mt-10 flex justify-center">
            <Button
              asChild
              className="rounded-full bg-primary px-7 text-sm shadow-sm hover:bg-primary/90 hover:shadow-md"
            >
              <Link href="/packages">
                All packages
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
