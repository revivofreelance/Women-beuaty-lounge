"use client";

import { useMemo, useState, useEffect } from "react";
import { galleryItems, galleryCategories, beforeAfter, stylists, type GalleryCategory } from "@/lib/salon-data";
import { getImage } from "@/lib/salon-images";
import { useSalonStore } from "@/lib/store";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BeforeAfterSlider } from "@/components/site/before-after-slider";
import {
  X, ChevronLeft, ChevronRight, Maximize2, CalendarHeart, ArrowRight, Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const FILTERS: (GalleryCategory | "All")[] = ["All", ...galleryCategories];

export function GalleryPage() {
  const { navigate, openBooking } = useSalonStore();
  const [active, setActive] = useState<GalleryCategory | "All">("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = useMemo(
    () => galleryItems.filter((g) => active === "All" || g.category === active),
    [active]
  );

  const closeLightbox = () => setLightboxIdx(null);
  const next = () => setLightboxIdx((i) => (i === null ? i : (i + 1) % filtered.length));
  const prev = () => setLightboxIdx((i) => (i === null ? i : (i - 1 + filtered.length) % filtered.length));

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIdx, filtered.length]);

  return (
    <div>
      <PageHero
        eyebrow="Our work"
        title="Gallery & transformations"
        description="Browse real client work across hair, makeup, bridal, nails and more. Filter by category or dive into our before-and-after transformations."
        imageKey="galleryHaircut"
        imageIndex={1}
      >
        <Button onClick={() => openBooking()} className="rounded-full bg-primary">
          <CalendarHeart className="mr-2 h-4 w-4" /> Book your transformation
        </Button>
      </PageHero>

      {/* Filters */}
      <section className="bg-background py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:flex-wrap sm:justify-center sm:mx-0 sm:px-0">
            {FILTERS.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={cn(
                  "whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active === c ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground/75 hover:bg-secondary/70"
                )}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {filtered.map((g, i) => {
              const st = stylists.find((s) => s.slug === g.stylistSlug);
              return (
                <Reveal key={g.id} delay={(i % 4) * 50}>
                  <button
                    onClick={() => setLightboxIdx(i)}
                    className="group relative block aspect-square w-full overflow-hidden rounded-xl"
                  >
                    <img src={getImage(g.imageKey, g.imageIndex)} alt={g.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-foreground/80 via-transparent to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                      <p className="text-sm font-semibold text-background">{g.title}</p>
                      <p className="text-xs text-background/75">{g.category}{st ? ` · ${st.name}` : ""}</p>
                    </div>
                    <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-background/80 text-foreground opacity-0 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Before & After */}
      <section className="border-t border-border/60 bg-foreground py-16 text-background sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Real transformations"
            title="Before & after slider"
            description="Drag the handle to reveal the difference. Real clients, real results — no filters."
            light
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {beforeAfter.map((ba, i) => (
              <Reveal key={ba.id} delay={i * 100}>
                <BeforeAfterSlider
                  beforeSrc={getImage(ba.beforeKey, ba.beforeIndex)}
                  afterSrc={getImage(ba.afterKey, ba.afterIndex)}
                  alt={ba.title}
                />
                <div className="mt-4">
                  <h3 className="font-serif text-lg font-semibold">{ba.title}</h3>
                  <p className="text-sm text-background/70">{ba.service}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-background py-16 text-center">
        <Reveal className="mx-auto max-w-2xl px-4">
          <Sparkles className="mx-auto h-9 w-9 text-primary" />
          <h2 className="mt-4 font-serif text-3xl font-semibold">Your transformation, next</h2>
          <p className="mt-3 text-muted-foreground">Book a consultation and let our team craft a look that's uniquely yours.</p>
          <Button onClick={() => openBooking()} className="mt-6 rounded-full bg-primary">
            Book appointment <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Reveal>
      </section>

      {/* Lightbox */}
      {lightboxIdx !== null && filtered[lightboxIdx] && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/95 p-4 backdrop-blur-sm animate-fade-in"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            aria-label="Close"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-background/15 text-background transition-colors hover:bg-background/25"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous"
            className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full bg-background/15 text-background transition-colors hover:bg-background/25 sm:left-8"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next"
            className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full bg-background/15 text-background transition-colors hover:bg-background/25 sm:right-8"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <figure className="max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={getImage(filtered[lightboxIdx].imageKey, filtered[lightboxIdx].imageIndex)}
              alt={filtered[lightboxIdx].title}
              className="max-h-[80vh] w-auto rounded-xl object-contain"
            />
            <figcaption className="mt-4 text-center">
              <p className="font-serif text-lg font-semibold text-background">{filtered[lightboxIdx].title}</p>
              <p className="text-sm text-background/70">
                {filtered[lightboxIdx].category}
                {(() => {
                  const st = stylists.find((s) => s.slug === filtered[lightboxIdx].stylistSlug);
                  return st ? ` · by ${st.name}` : "";
                })()}
              </p>
              <Badge variant="secondary" className="mt-2">{lightboxIdx + 1} / {filtered.length}</Badge>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
