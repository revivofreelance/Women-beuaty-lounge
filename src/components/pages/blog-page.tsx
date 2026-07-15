"use client";

import { useMemo, useState } from "react";
import { blogPosts } from "@/lib/salon-data";
import { getImage } from "@/lib/salon-images";
import { useSalonStore } from "@/lib/store";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Clock, Search, ArrowRight, CalendarHeart, User } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Hair Care", "Skin Care", "Bridal", "Trends", "Seasonal"];

export function BlogPage() {
  const { navigate, openBooking } = useSalonStore();
  const [active, setActive] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return blogPosts.filter((p) => {
      const catMatch = active === "All" || p.category === active;
      const q = query.trim().toLowerCase();
      const qMatch = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [active, query]);

  const featured = blogPosts[0];

  return (
    <div>
      <PageHero
        eyebrow="Beauty tips & blog"
        title="Expert guides for everyday glow"
        description="Hair care, skincare, bridal prep and seasonal routines — written by our stylists and therapists. Learn, then book."
        imageKey="blogHair"
        imageIndex={1}
      >
        <Button onClick={() => openBooking()} className="rounded-full bg-primary"><CalendarHeart className="mr-2 h-4 w-4" /> Book a consultation</Button>
      </PageHero>

      <section className="bg-background py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Featured */}
          <Reveal>
            <Card className="group mb-12 cursor-pointer overflow-hidden border-border/70 transition-shadow hover:shadow-xl" onClick={() => navigate("blog-detail", { blogSlug: featured.slug })}>
              <div className="grid md:grid-cols-2">
                <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto">
                  <img src={getImage(featured.imageKey, featured.imageIndex)} alt={featured.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <Badge className="absolute left-4 top-4 bg-primary text-primary-foreground">Featured</Badge>
                </div>
                <CardContent className="flex flex-col justify-center p-7 sm:p-9">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <Badge variant="secondary">{featured.category}</Badge>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{featured.readTime}</span>
                  </div>
                  <h2 className="mt-3 font-serif text-2xl font-semibold leading-tight sm:text-3xl">{featured.title}</h2>
                  <p className="mt-3 text-pretty text-muted-foreground">{featured.excerpt}</p>
                  <div className="mt-5 flex items-center gap-3 border-t border-border/60 pt-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary"><User className="h-4 w-4" /></span>
                    <div>
                      <p className="text-sm font-medium">{featured.author}</p>
                      <p className="text-xs text-muted-foreground">{featured.date}</p>
                    </div>
                    <span className="ml-auto flex items-center gap-1 text-sm font-medium text-primary">Read <ArrowRight className="h-3.5 w-3.5" /></span>
                  </div>
                </CardContent>
              </div>
            </Card>
          </Reveal>

          {/* Search + filter */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative max-w-md flex-1">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search articles..." className="rounded-full pl-10" />
            </div>
            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-wrap lg:px-0">
              {CATEGORIES.map((c) => (
                <button key={c} onClick={() => setActive(c)} className={cn("whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors", active === c ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground/75 hover:bg-secondary/70")}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <p className="mt-16 text-center text-muted-foreground">No articles match "{query}".</p>
          ) : (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 3) * 70}>
                  <Card className="group h-full cursor-pointer overflow-hidden border-border/70 transition-all hover:-translate-y-1 hover:shadow-lg" onClick={() => navigate("blog-detail", { blogSlug: p.slug })}>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img src={getImage(p.imageKey, p.imageIndex)} alt={p.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <Badge className="absolute left-3 top-3 bg-background/90 text-foreground hover:bg-background">{p.category}</Badge>
                    </div>
                    <CardContent className="p-5">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{p.date}</span><span>·</span><span className="flex items-center gap-1"><Clock className="h-3 w-3" />{p.readTime}</span>
                      </div>
                      <h3 className="mt-2 font-serif text-lg font-semibold leading-snug">{p.title}</h3>
                      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.excerpt}</p>
                      <p className="mt-4 text-xs text-muted-foreground">By {p.author}</p>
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
