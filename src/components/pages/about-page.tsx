"use client";

import { salonInfo, salonValues, certifications, awards, brandsUsed, stylists } from "@/lib/salon-data";
import { getImage } from "@/lib/salon-images";
import { useSalonStore } from "@/lib/store";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Heart, ShieldCheck, Sparkles, Leaf, Award, Target, Eye, Quote,
  ArrowRight, CalendarHeart, Users, CheckCircle2, HandHeart, Star,
} from "lucide-react";

export function AboutPage() {
  const { navigate, openBooking } = useSalonStore();
  const founder = stylists.find((s) => s.slug === "ananya-rao") ?? stylists[0];

  return (
    <div>
      <PageHero
        eyebrow="Our story"
        title="Beauty with a beating heart"
        description={`Founded in ${salonInfo.established}, Lumière began with a simple belief — that a salon should listen first, then style. Eleven years on, that belief still guides every appointment.`}
        imageKey="salonInterior2"
        imageIndex={1}
      >
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => openBooking()} className="rounded-full bg-primary"><CalendarHeart className="mr-2 h-4 w-4" /> Visit us</Button>
          <Button onClick={() => navigate("team")} variant="outline" className="rounded-full border-background/30 bg-background/10 text-background backdrop-blur-sm hover:bg-background/20 hover:text-background">Meet the team</Button>
        </div>
      </PageHero>

      {/* Stats */}
      <section className="bg-background py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            { icon: Star, value: `${salonInfo.stats.years}`, label: "Years of care" },
            { icon: Users, value: salonInfo.stats.clients, label: "Happy clients" },
            { icon: Sparkles, value: `${salonInfo.stats.stylists}`, label: "Expert stylists" },
            { icon: Heart, value: `${salonInfo.stats.rating}`, label: "Average rating" },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 70} className="text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary"><s.icon className="h-5 w-5" /></span>
              <p className="mt-3 font-serif text-3xl font-bold sm:text-4xl">{s.value}</p>
              <p className="text-xs uppercase tracking-wider text-muted-foreground sm:text-sm">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Story + image */}
      <section className="bg-blush py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              <img src={getImage("hero", 1)} alt="Lumière salon" className="aspect-[3/4] w-full rounded-2xl object-cover shadow-lg" />
              <img src={getImage("ambiance", 1)} alt="Salon ambiance" className="mt-8 aspect-[3/4] w-full rounded-2xl object-cover shadow-lg" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading eyebrow="How it began" title="From a single chair to a beloved lounge" align="left" />
            <div className="mt-5 space-y-4 text-pretty leading-relaxed text-foreground/80">
              <p>Lumière Beauty Lounge opened its doors in {salonInfo.established} in the heart of Indiranagar, founded by Ananya Rao after a decade of training with Vidal Sassoon in London. The vision was simple: a salon that treats every client like the only client.</p>
              <p>Eleven years on, we've grown to a team of {salonInfo.stats.stylists} stylists, artists and therapists — but our philosophy hasn't changed. Every service still starts with a conversation. Every price is still confirmed upfront. Every tool is still sterilised to hospital grade.</p>
              <p>Today, over {salonInfo.stats.clients} clients trust us with their hair, skin and most important days. We're proud to be a Bengaluru original — and prouder still of the community that made us one.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <Card className="h-full border-border/70">
                <CardContent className="p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><Target className="h-6 w-6" /></span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold">Our mission</h3>
                  <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                    To make expert beauty care accessible, transparent and genuinely caring — so every client leaves feeling more like themselves, not less.
                  </p>
                </CardContent>
              </Card>
            </Reveal>
            <Reveal delay={100}>
              <Card className="h-full border-border/70">
                <CardContent className="p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><Eye className="h-6 w-6" /></span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold">Our vision</h3>
                  <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                    To be Bengaluru's most trusted salon — known not just for the work we do, but for the way we make people feel: heard, respected and beautifully cared for.
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-blush py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="What we stand for" title="Our core values" description="Four principles that shape every decision, every appointment and every interaction at Lumière." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Heart, ...salonValues[0] },
              { icon: ShieldCheck, ...salonValues[1] },
              { icon: Sparkles, ...salonValues[2] },
              { icon: Award, ...salonValues[3] },
            ].map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <Card className="h-full border-border/70">
                  <CardContent className="p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><v.icon className="h-5 w-5" /></span>
                    <h3 className="mt-4 font-serif text-lg font-semibold">{v.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{v.description}</p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Founder's message */}
      <section className="bg-foreground py-16 text-background sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <Reveal className="lg:col-span-1">
            <div className="relative mx-auto max-w-xs">
              <img src={getImage(founder.imageKey, founder.imageIndex)} alt={founder.name} className="aspect-[4/5] w-full rounded-3xl object-cover shadow-2xl" />
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-2">
            <Quote className="h-10 w-10 text-salon-gold" />
            <blockquote className="mt-4 font-serif text-2xl font-medium leading-snug sm:text-3xl">
              "I wanted to build a salon where the conversation matters as much as the cut. Where you walk in feeling heard, and walk out feeling like yourself — only more so. Eleven years on, that's still the standard I hold our team to."
            </blockquote>
            <div className="mt-6">
              <p className="font-semibold">{founder.name}</p>
              <p className="text-sm text-background/70">Founder & Creative Director, Lumière Beauty Lounge</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Certifications & awards */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="Credentials" title="Certifications" align="left" />
              <ul className="mt-6 space-y-3">
                {certifications.map((c, i) => (
                  <Reveal key={c} delay={i * 60}>
                    <li className="flex items-center gap-3 rounded-xl border border-border/70 bg-secondary/30 p-4">
                      <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="font-medium">{c}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
            <div>
              <SectionHeading eyebrow="Recognition" title="Awards & press" align="left" />
              <ul className="mt-6 space-y-3">
                {awards.map((a, i) => (
                  <Reveal key={a.title} delay={i * 60}>
                    <li className="flex items-center gap-3 rounded-xl border border-border/70 bg-secondary/30 p-4">
                      <Award className="h-5 w-5 flex-shrink-0 text-salon-gold" />
                      <div>
                        <p className="font-medium">{a.title}</p>
                        <p className="text-xs text-muted-foreground">{a.year}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Hygiene */}
      <section className="bg-blush py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Non-negotiable" title="Hygiene standards" description="Your safety is the foundation of everything we do. Here's how we keep Lumière spotless." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: ShieldCheck, title: "UV-sterilised tools", desc: "All metal tools go through a UV steriliser between every client." },
              { icon: Leaf, title: "Single-use applicators", desc: "Wax, masks and make-up use disposable, single-use applicators." },
              { icon: Sparkles, title: "90°C-laundered towels", desc: "Every towel is washed at 90°C and used for one client only." },
              { icon: HandHeart, title: "Gloved therapists", desc: "Therapists wear fresh gloves for every service, every time." },
              { icon: CheckCircle2, title: "Sealed products", desc: "Products are decanted into sealed, labelled containers — never shared." },
              { icon: Heart, title: "Daily deep clean", desc: "The entire salon is deep-cleaned before opening and after closing." },
            ].map((h, i) => (
              <Reveal key={h.title} delay={(i % 3) * 70}>
                <Card className="h-full border-border/70">
                  <CardContent className="p-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><h.icon className="h-5 w-5" /></span>
                    <h3 className="mt-3 font-semibold">{h.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{h.desc}</p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <HandHeart className="mx-auto h-10 w-10 text-primary" />
            <h2 className="mt-4 font-serif text-3xl font-semibold">Giving back to Bengaluru</h2>
            <p className="mt-3 text-pretty text-muted-foreground">
              We partner with local women's shelters to offer free grooming and confidence-building sessions quarterly. A portion of every bridal package supports the Asha Foundation's vocational training programme for women.
            </p>
            <Button onClick={() => navigate("contact")} variant="outline" className="mt-6 rounded-full">
              Learn about our community work <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
