"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { services, serviceCategories, type ServiceCategory } from "@/lib/salon-data";
import { getImage } from "@/lib/salon-images";
import { useSalonStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { Clock, Search, ArrowRight, CalendarHeart, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type Filter = "All" | ServiceCategory;

export default function ServicesPage() {
  const { openBooking } = useSalonStore();
  const [activeCategory, setActiveCategory] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) => {
      const matchesCategory = activeCategory === "All" || s.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query]);

  const chips: Filter[] = ["All", ...serviceCategories.map((c) => c.name)];

  return (
    <div className="flex flex-col">
      {/* ============== HERO ============== */}
      <PageHero
        eyebrow="Our services"
        title="Beauty services for every you"
        description="Explore 120+ services across 12 categories — from precision cuts and hand-painted balayage to facials, bridal artistry, spa rituals and nail design. Every service is delivered by certified, senior stylists in our Hayes Valley studio."
        imageKey="salonInterior2"
        imageIndex={0}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button
            onClick={() => openBooking()}
            className="rounded-full bg-primary px-6 text-sm shadow-sm transition-all hover:bg-primary/90 hover:shadow-md"
          >
            <CalendarHeart className="mr-2 h-4 w-4" />
            Book Now
          </Button>
          <a
            href="#services-grid"
            className="inline-flex items-center gap-1.5 rounded-full border border-background/30 bg-background/10 px-5 py-2.5 text-sm font-medium text-background backdrop-blur-sm transition-colors hover:bg-background/20"
          >
            Browse services
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </PageHero>

      {/* ============== SEARCH + FILTERS ============== */}
      <section className="border-b border-border/60 bg-background">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5">
            <div className="relative w-full max-w-xl">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services — try “balayage”, “facial”, “bridal”…"
                className="h-12 rounded-full border-border/70 bg-background pl-11 pr-4 text-sm shadow-sm focus-visible:ring-primary"
                aria-label="Search services"
              />
            </div>

            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0">
              {chips.map((chip) => {
                const active = chip === activeCategory;
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setActiveCategory(chip)}
                    className={cn(
                      "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-all",
                      active
                        ? "border-primary bg-primary text-primary-foreground shadow-sm"
                        : "border-border/70 bg-background text-foreground/75 hover:border-primary/40 hover:text-primary"
                    )}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>

            <p className="text-sm text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "service" : "services"}
              {activeCategory !== "All" && (
                <>
                  {" "}in <span className="font-semibold text-foreground">{activeCategory}</span>
                </>
              )}
              {query.trim() && (
                <>
                  {" "}matching “<span className="font-semibold text-foreground">{query.trim()}</span>”
                </>
              )}
            </p>
          </div>
        </div>
      </section>

      {/* ============== SERVICES GRID ============== */}
      <section id="services-grid" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-3xl border border-dashed border-border/70 bg-secondary/30 px-6 py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Search className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-foreground">No services found</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                We couldn&apos;t find a service matching your search. Try a different keyword or
                browse all categories.
              </p>
              <Button
                onClick={() => {
                  setQuery("");
                  setActiveCategory("All");
                }}
                className="rounded-full bg-primary px-5"
              >
                Clear filters
              </Button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((s, i) => (
                <Reveal key={s.slug} delay={Math.min(i * 60, 360)}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-2xl"
                  >
                    <Card className="h-full overflow-hidden p-0 gap-0 border-border/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                      {/* Image */}
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img
                          src={getImage(s.imageKey, 0)}
                          alt={s.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 via-transparent to-transparent" />
                        <Badge className="absolute left-3 top-3 rounded-full border border-background/20 bg-background/85 text-foreground backdrop-blur-sm hover:bg-background/85">
                          {s.category}
                        </Badge>
                        {s.popular && (
                          <Badge className="absolute right-3 top-3 gap-1 rounded-full bg-primary px-2.5 text-primary-foreground shadow-sm">
                            <Sparkles className="h-3 w-3" />
                            Popular
                          </Badge>
                        )}
                        <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-background/85 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
                          <Clock className="h-3.5 w-3.5 text-primary" />
                          {s.duration}
                        </div>
                      </div>

                      {/* Body */}
                      <CardContent className="p-5">
                        <h3 className="font-serif text-lg font-semibold leading-snug text-foreground">
                          {s.name}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                          {s.shortDescription}
                        </p>
                        <div className="mt-4 flex items-end justify-between">
                          <div>
                            <p className="text-xs uppercase tracking-wide text-muted-foreground">
                              Starting
                            </p>
                            <p className="font-serif text-xl font-semibold text-primary">
                              from ${s.startingPrice}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-1">
                            Details
                            <ArrowRight className="h-4 w-4 text-primary" />
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============== CTA ============== */}
      <section className="bg-blush py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 text-center sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-center gap-5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-salon-rose">
              <span className="h-px w-6 bg-salon-rose/50" />
              Still exploring?
              <span className="h-px w-6 bg-salon-rose/50" />
            </span>
            <h2 className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              Can&apos;t find what you&apos;re looking for?
            </h2>
            <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
              Our team is happy to help you choose the right service, build a custom package, or
              answer any questions before you book. Reach out — we usually reply within a few hours.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button asChild className="rounded-full bg-primary px-6">
                <Link href="/contact">
                  Contact us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                onClick={() => openBooking()}
                variant="outline"
                className="rounded-full px-6"
              >
                <CalendarHeart className="mr-2 h-4 w-4" />
                Book a consultation
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
