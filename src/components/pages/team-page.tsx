"use client";

import { stylists, salonInfo } from "@/lib/salon-data";
import { getImage } from "@/lib/salon-images";
import { useSalonStore } from "@/lib/store";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Stars } from "@/components/site/stars";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarHeart, ArrowRight, Award, Languages, Sparkles, Heart } from "lucide-react";

export function TeamPage() {
  const { navigate, openBooking } = useSalonStore();

  return (
    <div>
      <PageHero
        eyebrow="Our team"
        title="Meet the people behind your glow"
        description="Our stylists, colourists, makeup artists and therapists bring decades of combined training and a genuine love for what they do."
        imageKey="stylist1"
        imageIndex={1}
      >
        <Button onClick={() => openBooking()} className="rounded-full bg-primary">
          <CalendarHeart className="mr-2 h-4 w-4" /> Book with a stylist
        </Button>
      </PageHero>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stylists.map((st, i) => (
              <Reveal key={st.slug} delay={(i % 3) * 80}>
                <Card
                  className="group h-full cursor-pointer overflow-hidden border-border/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5"
                  onClick={() => navigate("stylist-detail", { stylistSlug: st.slug })}
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img src={getImage(st.imageKey, st.imageIndex)} alt={st.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/15 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 text-background">
                      <p className="text-xs uppercase tracking-wider text-background/70">{st.position}</p>
                      <h3 className="font-serif text-xl font-semibold">{st.name}</h3>
                      <div className="mt-1.5 flex items-center gap-2">
                        <Stars rating={st.rating} size={13} />
                        <span className="text-xs text-background/80">{st.rating} · {st.reviews} reviews</span>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <p className="line-clamp-2 text-sm text-muted-foreground">{st.bio}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {st.expertise.slice(0, 3).map((e) => (
                        <Badge key={e} variant="secondary" className="text-xs">{e}</Badge>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
                      <span>{st.experience} experience</span>
                      <span className="flex items-center gap-1 font-medium text-primary">View profile <ArrowRight className="h-3 w-3" /></span>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Join the team CTA */}
      <section className="border-t border-border/60 bg-blush py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <Sparkles className="mx-auto h-9 w-9 text-primary" />
            <h2 className="mt-4 font-serif text-3xl font-semibold">Want to join our team?</h2>
            <p className="mt-3 text-pretty text-muted-foreground">
              We're always looking for passionate, skilled stylists, artists and therapists. If beauty is your craft, we'd love to meet you.
            </p>
            <Button onClick={() => navigate("careers")} className="mt-6 rounded-full bg-primary">
              View open roles <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
