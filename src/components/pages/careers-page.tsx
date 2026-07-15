"use client";

import { careers, salonInfo } from "@/lib/salon-data";
import { getImage } from "@/lib/salon-images";
import { useSalonStore } from "@/lib/store";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, MapPin, Clock, ArrowRight, Heart, Sparkles, GraduationCap, Send, CheckCircle2 } from "lucide-react";

export function CareersPage() {
  const { openBooking } = useSalonStore();

  return (
    <div>
      <PageHero
        eyebrow="Careers"
        title="Build your craft with us"
        description="We're a team that learns, grows and celebrates together. If beauty is your calling, Lumière could be your home."
        imageKey="stylist2"
        imageIndex={1}
      />

      {/* Why work with us */}
      <section className="bg-background py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Why Lumière" title="A place to grow" description="We invest in our people the way we invest in our clients — with care, consistency and real opportunity." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: GraduationCap, title: "Continuous training", desc: "Quarterly workshops with L'Oréal, Wella, MAC and more — fully sponsored." },
              { icon: Heart, title: "Real work-life balance", desc: "Rotating shifts, no late nights, and genuine respect for your time." },
              { icon: Sparkles, title: "Best commission in town", desc: "Industry-leading pay, service commissions and product incentives." },
              { icon: CheckCircle2, title: "Health & wellness", desc: "Health insurance, mental-health support and free salon services." },
            ].map((b, i) => (
              <Reveal key={b.title} delay={i * 80}>
                <Card className="h-full border-border/70">
                  <CardContent className="p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><b.icon className="h-5 w-5" /></span>
                    <h3 className="mt-3 font-semibold">{b.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{b.desc}</p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section className="bg-blush py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Open positions" title="Current openings" description="Don't see your role? Send us your portfolio — we're always meeting great talent." />
          <div className="mt-10 space-y-4">
            {careers.map((r, i) => (
              <Reveal key={r.title} delay={i * 70}>
                <Card className="border-border/70 transition-shadow hover:shadow-lg">
                  <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
                    <div className="flex flex-1 flex-col gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-serif text-xl font-semibold">{r.title}</h3>
                        <Badge variant="secondary">{r.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{r.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{r.location}</span>
                        <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" />{r.experience}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{r.type}</span>
                      </div>
                    </div>
                    <a href={`mailto:${salonInfo.email}?subject=Application: ${encodeURIComponent(r.title)}`}>
                      <Button className="rounded-full bg-primary">Apply <Send className="ml-2 h-4 w-4" /></Button>
                    </a>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>

          {/* General application */}
          <Reveal>
            <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-3xl bg-foreground p-8 text-background sm:p-10 md:flex-row">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-salon-gold text-foreground"><Heart className="h-7 w-7" /></span>
                <div>
                  <h3 className="font-serif text-2xl font-semibold">Don't see your role?</h3>
                  <p className="mt-1 text-sm text-background/75">Send your portfolio and a note about yourself. We'd love to meet you.</p>
                </div>
              </div>
              <a href={`mailto:${salonInfo.email}?subject=General%20Application`}>
                <Button className="rounded-full bg-background text-foreground hover:bg-background/90">Get in touch <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
