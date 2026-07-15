"use client";

import { useMemo, useState } from "react";
import { services, serviceCategories, type ServiceCategory } from "@/lib/salon-data";
import { getImage } from "@/lib/salon-images";
import { useSalonStore } from "@/lib/store";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Clock, Search, ArrowRight, CalendarHeart, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const CATS: (ServiceCategory | "All")[] = ["All", ...serviceCategories.map((c) => c.name)];

export function ServicesPage() {
  const { navigate, openBooking } = useSalonStore();
  const [active, setActive] = useState<ServiceCategory | "All">("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return services.filter((s) => {
      const catMatch = active === "All" || s.category === active;
      const q = query.trim().toLowerCase();
      const qMatch = !q || s.name.toLowerCase().includes(q) || s.shortDescription.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [active, query]);

  return (
    <div>
      <PageHero
        eyebrow="Our services"
        title="Beauty services for every you"
        description="Explore our full menu of hair, skin, makeup, bridal, spa and nail services. Each one tailored, transparently priced and delivered by certified professionals."
        imageKey="salonInterior2"
        imageIndex={0}
      >
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => openBooking()} className="rounded-full bg-primary">
            <CalendarHeart className="mr-2 h-4 w-4" /> Book now
          </Button>
          <Button onClick={() => navigate("pricing")} variant="outline" className="rounded-full border-background/30 bg-background/10 text-background backdrop-blur-sm hover:bg-background/20 hover:text-background">
            See pricing
          </Button>
        </div>
      </PageHero>

      <section className="bg-background py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Search + filter */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative max-w-md flex-1">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services..."
                className="rounded-full pl-10"
              />
            </div>
            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-wrap lg:px-0">
              {CATS.map((c) => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={cn(
                    "whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    active === c
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground/75 hover:bg-secondary/70"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Results */}
          {filtered.length === 0 ? (
            <div className="mt-16 text-center">
              <Sparkles className="mx-auto h-10 w-10 text-muted-foreground/50" />
              <p className="mt-4 text-muted-foreground">No services match "{query}". Try another search.</p>
            </div>
          ) : (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((s, i) => (
                <Reveal key={s.slug} delay={(i % 3) * 70}>
                  <Card
                    className="group h-full cursor-pointer overflow-hidden border-border/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5"
                    onClick={() => navigate("service-detail", { serviceSlug: s.slug })}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img src={getImage(s.imageKey, 0)} alt={s.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 to-transparent" />
                      <Badge className="absolute left-3 top-3 bg-background/90 text-foreground hover:bg-background">{s.category}</Badge>
                      {s.popular && <Badge className="absolute right-3 top-3 bg-salon-gold text-foreground">Popular</Badge>}
                      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-background">
                        <Clock className="h-3.5 w-3.5" />
                        <span className="text-xs font-medium">{s.duration}</span>
                      </div>
                    </div>
                    <CardContent className="p-5">
                      <h3 className="font-serif text-lg font-semibold leading-snug">{s.name}</h3>
                      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{s.shortDescription}</p>
                      <div className="mt-4 flex items-center justify-between">
                        <div>
                          <span className="text-xs text-muted-foreground">from</span>
                          <span className="ml-1 font-serif text-xl font-semibold text-primary">₹{s.startingPrice}</span>
                        </div>
                        <span className="flex items-center gap-1 text-sm font-medium text-primary">
                          Details <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
