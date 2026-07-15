"use client";

import { packages, testimonials, stylists, services, salonInfo } from "@/lib/salon-data";
import { getImage } from "@/lib/salon-images";
import { useSalonStore } from "@/lib/store";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Stars } from "@/components/site/stars";
import {
  CalendarHeart, Crown, CheckCircle2, ArrowRight, Heart, Sparkles,
  Camera, MapPin, Clock, Phone, Gem, Quote,
} from "lucide-react";

const bridalPackages = packages.filter((p) => p.name.toLowerCase().includes("bridal") || p.name.toLowerCase().includes("pre-bridal"));
const bridalServices = services.filter((s) => s.category === "Bridal" || s.category === "Makeup");
const kavya = stylists.find((s) => s.slug === "kavya-reddy") ?? stylists[0];
const bridalTestimonials = testimonials.slice(0, 3);

const processSteps = [
  { step: "01", title: "Consultation", desc: "We meet (in-salon or video) to understand your wedding timeline, outfits, and the look you envision." },
  { step: "02", title: "Pre-bridal prep", desc: "A 4–6 week skin and hair plan with weekly facials, hair spas and treatments for a flawless canvas." },
  { step: "03", title: "Trial session", desc: "We finalise your wedding-day look — makeup, hair and draping — so the big day is stress-free." },
  { step: "04", title: "Wedding day", desc: "Our team arrives on-location, sets up, and crafts your look with 14+ hour wear products." },
];

export function BridalPage() {
  const { navigate, openBooking } = useSalonStore();

  return (
    <div>
      <PageHero
        eyebrow="Bridal at Lumière"
        title="Your most beautiful day, beautifully you"
        description="From pre-bridal prep to the final touch-up, our bridal team crafts looks that last tears, hugs and 14 hours of celebration — on-location across Bengaluru."
        imageKey="bridal"
        imageIndex={0}
      >
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => openBooking({ service: "bridal-makeup" })} className="rounded-full bg-primary"><CalendarHeart className="mr-2 h-4 w-4" /> Book bridal trial</Button>
          <Button onClick={() => navigate("gallery")} variant="outline" className="rounded-full border-background/30 bg-background/10 text-background backdrop-blur-sm hover:bg-background/20 hover:text-background">See bridal gallery</Button>
        </div>
      </PageHero>

      {/* Intro stats */}
      <section className="bg-background py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            { icon: Heart, value: "600+", label: "Brides styled" },
            { icon: Clock, value: "14 hrs", label: "Wear time" },
            { icon: MapPin, value: "On-location", label: "Across Bengaluru" },
            { icon: Stars, value: "5.0", label: "Bridal rating" },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 70} className="text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary"><s.icon className="h-5 w-5" /></span>
              <p className="mt-3 font-serif text-2xl font-bold sm:text-3xl">{s.value}</p>
              <p className="text-xs uppercase tracking-wider text-muted-foreground sm:text-sm">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Bridal services */}
      <section className="bg-blush py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Bridal services" title="Looks for every function" description="From the engagement to the reception, we craft a cohesive yet varied look for each of your celebrations." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bridalServices.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 70}>
                <Card className="group h-full cursor-pointer overflow-hidden border-border/70 transition-all hover:-translate-y-1 hover:shadow-lg" onClick={() => navigate("service-detail", { serviceSlug: s.slug })}>
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={getImage(s.imageKey, 0)} alt={s.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <CardContent className="p-5">
                    <Badge variant="secondary" className="text-xs">{s.category}</Badge>
                    <h3 className="mt-2 font-serif text-lg font-semibold">{s.name}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{s.shortDescription}</p>
                    <p className="mt-3 text-sm font-semibold text-primary">from ₹{s.startingPrice}</p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="The journey" title="Your bridal journey, step by step" description="A thoughtful, proven process so you feel calm, prepared and absolutely radiant on your wedding day." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((p, i) => (
              <Reveal key={p.step} delay={i * 90}>
                <div className="relative h-full rounded-2xl border border-border/70 bg-secondary/30 p-6">
                  <span className="font-serif text-4xl font-bold text-primary/30">{p.step}</span>
                  <h3 className="mt-3 font-serif text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                  {i < processSteps.length - 1 && <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-primary/40 lg:block" />}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lead artist */}
      <section className="border-y border-border/60 bg-foreground py-16 text-background sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <Reveal>
            <div className="relative">
              <img src={getImage(kavya.imageKey, kavya.imageIndex)} alt={kavya.name} className="aspect-[4/5] w-full rounded-3xl object-cover shadow-2xl" />
              <div className="absolute -bottom-5 -right-5 rounded-2xl bg-salon-gold px-5 py-4 text-center text-foreground shadow-lg">
                <p className="font-serif text-3xl font-bold">{kavya.reviews}+</p>
                <p className="text-xs uppercase tracking-wider">Brides styled</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <Badge className="bg-salon-gold text-foreground">Lead bridal artist</Badge>
            <h2 className="mt-4 font-serif text-3xl font-semibold sm:text-4xl">{kavya.name}</h2>
            <p className="mt-1 text-background/70">{kavya.position}</p>
            <div className="mt-3 flex items-center gap-2">
              <Stars rating={kavya.rating} size={16} />
              <span className="text-sm text-background/70">{kavya.rating} · {kavya.reviews} reviews</span>
            </div>
            <p className="mt-5 text-pretty leading-relaxed text-background/85">{kavya.bio}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {kavya.expertise.map((e) => <Badge key={e} variant="outline" className="border-background/30 text-background">{e}</Badge>)}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button onClick={() => openBooking({ stylist: kavya.slug, service: "bridal-makeup" })} className="rounded-full bg-background text-foreground hover:bg-background/90">
                <CalendarHeart className="mr-2 h-4 w-4" /> Book with {kavya.name.split(" ")[0]}
              </Button>
              <Button onClick={() => navigate("stylist-detail", { stylistSlug: kavya.slug })} variant="outline" className="rounded-full border-background/30 text-background hover:bg-background/10 hover:text-background">
                View profile
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bridal packages */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Bridal packages" title="Complete bridal bundles" description="Everything you need for the big day, bundled for savings. Customisable to your functions and budget." />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {bridalPackages.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <Card className="h-full overflow-hidden border-border/70">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img src={getImage(p.imageKey, p.imageIndex)} alt={p.name} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
                    <div className="absolute left-4 top-4 flex gap-2">
                      {p.popular && <Badge className="bg-primary text-primary-foreground">Most popular</Badge>}
                      <Badge className="bg-salon-gold text-foreground">Save {p.save}%</Badge>
                    </div>
                    <h3 className="absolute bottom-4 left-5 font-serif text-2xl font-semibold text-background">{p.name}</h3>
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
                      </div>
                      <Button onClick={() => openBooking({ service: p.slug })} className="rounded-full bg-primary">
                        <CalendarHeart className="mr-1.5 h-4 w-4" /> Enquire
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-blush py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Bride stories" title="Loved by our brides" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {bridalTestimonials.map((t, i) => (
              <Reveal key={t.id} delay={i * 80}>
                <Card className="h-full border-border/70">
                  <CardContent className="flex h-full flex-col p-6">
                    <Quote className="h-8 w-8 text-primary/30" />
                    <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-foreground/85">"{t.text}"</p>
                    <div className="mt-4 flex items-center gap-3 border-t border-border/60 pt-4">
                      <img src={getImage(t.imageKey, t.imageIndex)} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                      <div>
                        <p className="text-sm font-semibold">{t.name}</p>
                        <p className="text-xs text-muted-foreground">{t.service}</p>
                      </div>
                      <Stars rating={t.rating} size={12} />
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative isolate overflow-hidden bg-primary py-20 text-primary-foreground sm:py-24">
        <div className="absolute inset-0 -z-10 opacity-15">
          <img src={getImage("bridal2", 1)} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <Gem className="mx-auto h-10 w-10 text-salon-gold" />
            <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
              Let's plan your wedding-day look
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-primary-foreground/85">
              Book a complimentary bridal consultation. We'll talk timeline, looks and budget — no pressure, just inspiration.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button onClick={() => openBooking({ service: "bridal-makeup" })} size="lg" className="rounded-full bg-background px-7 text-base text-primary hover:bg-background/90">
                <CalendarHeart className="mr-2 h-5 w-5" /> Book bridal trial
              </Button>
              <a href={`tel:${salonInfo.phoneRaw}`}>
                <Button size="lg" variant="outline" className="rounded-full border-primary-foreground/40 bg-primary-foreground/10 px-7 text-base text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground/20">
                  <Phone className="mr-2 h-5 w-5" /> {salonInfo.phone}
                </Button>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
