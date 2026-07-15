"use client";

import { services, stylists } from "@/lib/salon-data";
import { getImage, getImages } from "@/lib/salon-images";
import { useSalonStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/site/reveal";
import { Stars } from "@/components/site/stars";
import {
  Clock, Tag, CheckCircle2, Flower, ShieldCheck, ArrowRight, ArrowLeft,
  CalendarHeart, Sparkles, User, Info, Wrench, Heart, ChevronRight,
} from "lucide-react";

export function ServiceDetailPage() {
  const { serviceSlug, navigate, openBooking } = useSalonStore();
  const service = services.find((s) => s.slug === serviceSlug) ?? services[0];
  const stylist = stylists.find((s) => s.slug === service.recommendedStylistSlug) ?? stylists[0];
  const related = services.filter((s) => service.relatedSlugs.includes(s.slug));
  const galleryImgs = service.galleryKeys.flatMap((k) => getImages(k)).slice(0, 4);

  return (
    <div className="bg-background">
      {/* Breadcrumb */}
      <div className="border-b border-border/60 bg-secondary/30">
        <nav className="mx-auto flex max-w-7xl items-center gap-1.5 px-4 py-3 text-sm text-muted-foreground sm:px-6 lg:px-8">
          <button onClick={() => navigate("home")} className="hover:text-primary">Home</button>
          <ChevronRight className="h-3.5 w-3.5" />
          <button onClick={() => navigate("services")} className="hover:text-primary">Services</button>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="truncate font-medium text-foreground">{service.name}</span>
        </nav>
      </div>

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={getImage(service.imageKey, 0)} alt={service.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/30" />
        </div>
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Reveal className="max-w-2xl">
            <Badge className="bg-background/20 text-background backdrop-blur-sm ring-1 ring-background/20 hover:bg-background/20">
              {service.category}
            </Badge>
            {service.popular && <Badge className="ml-2 bg-salon-gold text-foreground">Popular choice</Badge>}
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-background sm:text-5xl">
              {service.name}
            </h1>
            <p className="mt-4 text-pretty text-lg text-background/85">{service.shortDescription}</p>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-background">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-salon-gold" />
                <span className="text-sm font-medium">{service.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Tag className="h-5 w-5 text-salon-gold" />
                <span className="text-sm">from <span className="font-serif text-xl font-semibold">₹{service.startingPrice}</span></span>
              </div>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button onClick={() => openBooking({ service: service.slug })} className="rounded-full bg-primary px-6">
                <CalendarHeart className="mr-2 h-4 w-4" /> Book this service
              </Button>
              <Button onClick={() => navigate("services")} variant="outline" className="rounded-full border-background/30 bg-background/10 text-background backdrop-blur-sm hover:bg-background/20 hover:text-background">
                <ArrowLeft className="mr-2 h-4 w-4" /> All services
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Body */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {/* Main */}
          <div className="space-y-10 lg:col-span-2">
            <Reveal>
              <h2 className="font-serif text-2xl font-semibold">Overview</h2>
              <p className="mt-3 text-pretty leading-relaxed text-foreground/80">{service.overview}</p>
            </Reveal>

            <Reveal>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-border/70 bg-secondary/30 p-5">
                  <h3 className="flex items-center gap-2 font-semibold"><CheckCircle2 className="h-4 w-4 text-primary" /> Benefits</h3>
                  <ul className="mt-3 space-y-2">
                    {service.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-foreground/80">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-border/70 bg-secondary/30 p-5">
                  <h3 className="flex items-center gap-2 font-semibold"><User className="h-4 w-4 text-primary" /> Suitable for</h3>
                  <ul className="mt-3 space-y-2">
                    {service.suitableFor.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-foreground/80">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <h2 className="font-serif text-2xl font-semibold">What to expect</h2>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-border/70 p-5">
                  <h3 className="flex items-center gap-2 font-semibold"><Info className="h-4 w-4 text-primary" /> Preparation</h3>
                  <ul className="mt-3 space-y-2.5">
                    {service.preparation.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-foreground/80">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-600" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-border/70 p-5">
                  <h3 className="flex items-center gap-2 font-semibold"><Heart className="h-4 w-4 text-primary" /> After-care</h3>
                  <ul className="mt-3 space-y-2.5">
                    {service.aftercare.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-foreground/80">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-600" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold"><Wrench className="h-5 w-5 text-primary" /> Products we use</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {service.products.map((p) => (
                  <Badge key={p} variant="secondary" className="px-3 py-1.5 text-sm">{p}</Badge>
                ))}
              </div>
            </Reveal>

            {/* Gallery */}
            <Reveal>
              <h2 className="font-serif text-2xl font-semibold">Gallery</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {galleryImgs.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => navigate("gallery")}
                    className="group relative aspect-square overflow-hidden rounded-xl"
                  >
                    <img src={src} alt={`${service.name} result ${i + 1}`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </button>
                ))}
              </div>
            </Reveal>

            {/* FAQ */}
            <Reveal>
              <h2 className="font-serif text-2xl font-semibold">Frequently asked</h2>
              <Accordion type="single" collapsible className="mt-4 space-y-2">
                {service.faqs.map((f, i) => (
                  <AccordionItem key={i} value={`f-${i}`} className="rounded-xl border border-border/70 px-4">
                    <AccordionTrigger className="hover:no-underline">{f.q}</AccordionTrigger>
                    <AccordionContent className="text-pretty text-sm text-muted-foreground">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="sticky top-24 space-y-5">
              {/* Pricing card */}
              <Card className="overflow-hidden border-border/70">
                <CardContent className="p-6">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">Starting price</p>
                      <p className="font-serif text-3xl font-bold text-primary">₹{service.startingPrice}</p>
                    </div>
                    <Badge variant="secondary">{service.duration}</Badge>
                  </div>
                  {service.priceNote && <p className="mt-2 text-xs text-muted-foreground">{service.priceNote}</p>}
                  <Button onClick={() => openBooking({ service: service.slug })} className="mt-4 w-full rounded-full bg-primary">
                    <CalendarHeart className="mr-2 h-4 w-4" /> Book appointment
                  </Button>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                    <ShieldCheck className="h-3.5 w-3.5 text-green-600" /> Free cancellation up to 4 hours before
                  </p>
                </CardContent>
              </Card>

              {/* Recommended stylist */}
              <Card className="cursor-pointer overflow-hidden border-border/70 transition-shadow hover:shadow-lg" onClick={() => navigate("stylist-detail", { stylistSlug: stylist.slug })}>
                <CardContent className="p-5">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Recommended stylist</p>
                  <div className="mt-3 flex items-center gap-3">
                    <img src={getImage(stylist.imageKey, stylist.imageIndex)} alt={stylist.name} className="h-14 w-14 rounded-full object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{stylist.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{stylist.position}</p>
                      <div className="mt-1 flex items-center gap-1.5">
                        <Stars rating={stylist.rating} size={11} />
                        <span className="text-xs text-muted-foreground">{stylist.rating} · {stylist.reviews}</span>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-primary" />
                  </div>
                  <Button onClick={(e) => { e.stopPropagation(); openBooking({ service: service.slug, stylist: stylist.slug }); }} variant="outline" className="mt-4 w-full rounded-full">
                    Book with {stylist.name.split(" ")[0]}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </aside>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-border/60 bg-secondary/30 py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold">Related services</h2>
              <Button onClick={() => navigate("services")} variant="ghost" className="rounded-full">View all <ArrowRight className="ml-1 h-4 w-4" /></Button>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((s) => (
                <Card key={s.slug} className="group cursor-pointer overflow-hidden border-border/70 transition-all hover:-translate-y-1 hover:shadow-lg" onClick={() => navigate("service-detail", { serviceSlug: s.slug })}>
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={getImage(s.imageKey, 0)} alt={s.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-serif font-semibold">{s.name}</h3>
                    <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{s.shortDescription}</p>
                    <p className="mt-2 text-sm font-semibold text-primary">from ₹{s.startingPrice}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
