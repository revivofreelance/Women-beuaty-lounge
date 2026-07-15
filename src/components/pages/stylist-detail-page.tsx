"use client";

import { stylists, services } from "@/lib/salon-data";
import { getImage, getImages } from "@/lib/salon-images";
import { useSalonStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Stars } from "@/components/site/stars";
import { Reveal } from "@/components/site/reveal";
import {
  CalendarHeart, ArrowLeft, ArrowRight, Award, Languages, Sparkles,
  Heart, CheckCircle2, ChevronRight, Instagram, Clock,
} from "lucide-react";

export function StylistDetailPage() {
  const { stylistSlug, navigate, openBooking } = useSalonStore();
  const st = stylists.find((s) => s.slug === stylistSlug) ?? stylists[0];
  const portfolioImgs = getImages(st.imageKey).slice(0, 6).concat(getImages("galleryHaircut").slice(0, 3)).slice(0, 6);
  const relatedServices = services.filter((s) => s.recommendedStylistSlug === st.slug);
  const servicesForStylist = relatedServices.length > 0 ? relatedServices : services.filter((s) => st.expertise.some((e) => s.category.includes(e.split(" ")[0]))).slice(0, 3);

  return (
    <div className="bg-background">
      {/* Breadcrumb */}
      <div className="border-b border-border/60 bg-secondary/30">
        <nav className="mx-auto flex max-w-7xl items-center gap-1.5 px-4 py-3 text-sm text-muted-foreground sm:px-6 lg:px-8">
          <button onClick={() => navigate("home")} className="hover:text-primary">Home</button>
          <ChevronRight className="h-3.5 w-3.5" />
          <button onClick={() => navigate("team")} className="hover:text-primary">Our Team</button>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="truncate font-medium text-foreground">{st.name}</span>
        </nav>
      </div>

      {/* Hero */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <Reveal>
            <div className="relative">
              <img src={getImage(st.imageKey, st.imageIndex)} alt={st.name} className="aspect-[4/5] w-full rounded-3xl object-cover shadow-xl" />
              <div className="absolute -bottom-5 -right-5 hidden rounded-2xl bg-primary px-5 py-4 text-center text-primary-foreground shadow-lg sm:block">
                <p className="font-serif text-3xl font-bold">{st.rating}</p>
                <p className="text-xs uppercase tracking-wider text-primary-foreground/80">{st.reviews} reviews</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="flex flex-col justify-center">
            <Badge variant="secondary" className="w-fit">{st.position}</Badge>
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight sm:text-5xl">{st.name}</h1>
            <div className="mt-3 flex items-center gap-3">
              <Stars rating={st.rating} size={18} showValue />
              <span className="text-sm text-muted-foreground">· {st.reviews} reviews · {st.experience}</span>
            </div>
            <p className="mt-5 text-pretty leading-relaxed text-foreground/80">{st.bio}</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border/70 bg-secondary/30 p-4">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground"><Award className="h-3.5 w-3.5" /> Certifications</p>
                <ul className="mt-2 space-y-1.5">
                  {st.certifications.map((c) => (
                    <li key={c} className="flex items-start gap-1.5 text-sm text-foreground/80">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary" />{c}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-border/70 bg-secondary/30 p-4">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground"><Languages className="h-3.5 w-3.5" /> Languages</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {st.languages.map((l) => <Badge key={l} variant="outline" className="text-xs">{l}</Badge>)}
                </div>
                <p className="mt-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground"><Clock className="h-3.5 w-3.5" /> Availability</p>
                <p className="mt-1 text-sm text-foreground/80">{st.availability}</p>
              </div>
            </div>

            <div className="mt-5">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground"><Sparkles className="h-3.5 w-3.5" /> Expertise</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {st.expertise.map((e) => <Badge key={e} className="bg-primary/10 text-primary">{e}</Badge>)}
              </div>
            </div>

            <div className="mt-5">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground"><Heart className="h-3.5 w-3.5" /> Signature styles</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {st.favoriteStyles.map((e) => <Badge key={e} variant="secondary">{e}</Badge>)}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button onClick={() => openBooking({ stylist: st.slug })} className="rounded-full bg-primary px-6">
                <CalendarHeart className="mr-2 h-4 w-4" /> Book with {st.name.split(" ")[0]}
              </Button>
              <a href={st.social.instagram} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="rounded-full"><Instagram className="mr-2 h-4 w-4" /> Portfolio</Button>
              </a>
              <Button onClick={() => navigate("team")} variant="ghost" className="rounded-full">
                <ArrowLeft className="mr-2 h-4 w-4" /> All stylists
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Portfolio */}
      <section className="border-t border-border/60 bg-secondary/30 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-semibold">Portfolio</h2>
          <p className="mt-1 text-sm text-muted-foreground">A selection of {st.name.split(" ")[0]}'s recent work.</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {portfolioImgs.map((src, i) => (
              <Reveal key={i} delay={(i % 3) * 60}>
                <button onClick={() => navigate("gallery")} className="group relative aspect-square w-full overflow-hidden rounded-xl">
                  <img src={src} alt={`${st.name} work ${i + 1}`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services by this stylist */}
      {servicesForStylist.length > 0 && (
        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold">Services by {st.name.split(" ")[0]}</h2>
              <Button onClick={() => navigate("services")} variant="ghost" className="rounded-full">All services <ArrowRight className="ml-1 h-4 w-4" /></Button>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {servicesForStylist.map((s) => (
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
