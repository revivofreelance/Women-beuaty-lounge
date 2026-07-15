"use client";

import { useState } from "react";
import { salonInfo } from "@/lib/salon-data";
import { useSalonStore } from "@/lib/store";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  MapPin, Phone, Mail, Clock, MessageCircle, Send, CalendarHeart,
  Instagram, Facebook, Youtube, Navigation, CheckCircle2, Car,
} from "lucide-react";

export function ContactPage() {
  const { openBooking } = useSalonStore();
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "General enquiry", message: "" });

  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.ok) {
        setDone(true);
        toast.success("Message sent!", { description: "We'll get back to you within 24 hours." });
        setForm({ name: "", email: "", phone: "", subject: "General enquiry", message: "" });
      } else {
        toast.error("Could not send", { description: data.error });
      }
    } catch {
      toast.error("Network error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHero
        eyebrow="Get in touch"
        title="We'd love to hear from you"
        description="Book an appointment, ask a question or just say hello. Our team responds within 24 hours — usually much faster."
        imageKey="salonReception"
        imageIndex={0}
      >
        <Button onClick={() => openBooking()} className="rounded-full bg-primary"><CalendarHeart className="mr-2 h-4 w-4" /> Book appointment</Button>
      </PageHero>

      <section className="bg-background py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* Contact info */}
          <div>
            <Reveal>
              <h2 className="font-serif text-2xl font-semibold">Visit, call or message</h2>
              <p className="mt-2 text-muted-foreground">We're open seven days a week. Walk-ins welcome, appointments recommended.</p>
            </Reveal>

            <div className="mt-8 space-y-4">
              {[
                { icon: MapPin, title: "Address", lines: [salonInfo.address.line1, salonInfo.address.line2] },
                { icon: Phone, title: "Phone", lines: [salonInfo.phone], href: `tel:${salonInfo.phoneRaw}` },
                { icon: Mail, title: "Email", lines: [salonInfo.email], href: `mailto:${salonInfo.email}` },
                { icon: MessageCircle, title: "WhatsApp", lines: [salonInfo.whatsapp], href: `https://wa.me/${salonInfo.whatsappRaw}` },
              ].map((c, i) => (
                <Reveal key={c.title} delay={i * 60}>
                  <Card className="border-border/70">
                    <CardContent className="flex items-start gap-4 p-5">
                      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><c.icon className="h-5 w-5" /></span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.title}</p>
                        {c.lines.map((l) => (
                          <p key={l} className="font-medium">
                            {c.href ? <a href={c.href} className="hover:text-primary">{l}</a> : l}
                          </p>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </Reveal>
              ))}
            </div>

            {/* Hours */}
            <Reveal delay={200}>
              <Card className="mt-4 border-border/70">
                <CardContent className="p-5">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground"><Clock className="h-4 w-4" /> Opening hours</p>
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {salonInfo.hours.map((h) => (
                      <li key={h.day} className="flex justify-between border-b border-border/40 pb-1.5 last:border-0">
                        <span className="text-muted-foreground">{h.day}</span>
                        <span className="font-medium">{h.open} – {h.close}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>

            {/* Parking & landmarks */}
            <Reveal delay={260}>
              <Card className="mt-4 border-border/70">
                <CardContent className="p-5">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground"><Car className="h-4 w-4" /> Getting here</p>
                  <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                    {salonInfo.landmarks.map((l) => <li key={l} className="flex items-start gap-2"><Navigation className="mt-0.5 h-3.5 w-3.5 text-primary" /> {l}</li>)}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>

            {/* Social */}
            <Reveal delay={320}>
              <div className="mt-6 flex items-center gap-3">
                <span className="text-sm text-muted-foreground">Follow us:</span>
                <a href={salonInfo.social.instagram} aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-foreground/70 transition-colors hover:bg-primary hover:text-primary-foreground"><Instagram className="h-4 w-4" /></a>
                <a href={salonInfo.social.facebook} aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-foreground/70 transition-colors hover:bg-primary hover:text-primary-foreground"><Facebook className="h-4 w-4" /></a>
                <a href={salonInfo.social.youtube} aria-label="YouTube" className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-foreground/70 transition-colors hover:bg-primary hover:text-primary-foreground"><Youtube className="h-4 w-4" /></a>
              </div>
            </Reveal>
          </div>

          {/* Form + map */}
          <div className="space-y-6">
            <Reveal>
              <Card className="border-border/70">
                <CardContent className="p-6 sm:p-7">
                  {done ? (
                    <div className="flex flex-col items-center py-8 text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600"><CheckCircle2 className="h-8 w-8" /></div>
                      <h3 className="mt-4 font-serif text-xl font-semibold">Message sent!</h3>
                      <p className="mt-2 text-sm text-muted-foreground">Thanks for reaching out. We'll reply within 24 hours.</p>
                      <Button onClick={() => setDone(false)} variant="outline" className="mt-5 rounded-full">Send another</Button>
                    </div>
                  ) : (
                    <form onSubmit={submit} className="space-y-4">
                      <h3 className="font-serif text-xl font-semibold">Send us a message</h3>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="c-name">Name *</Label>
                          <Input id="c-name" value={form.name} onChange={(e) => set("name", e.target.value)} required className="rounded-xl" placeholder="Your name" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="c-phone">Phone</Label>
                          <Input id="c-phone" value={form.phone} onChange={(e) => set("phone", e.target.value)} className="rounded-xl" placeholder="+91 ..." />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="c-email">Email *</Label>
                        <Input id="c-email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} required className="rounded-xl" placeholder="you@email.com" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="c-subject">Subject</Label>
                        <Input id="c-subject" value={form.subject} onChange={(e) => set("subject", e.target.value)} className="rounded-xl" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="c-msg">Message *</Label>
                        <Textarea id="c-msg" value={form.message} onChange={(e) => set("message", e.target.value)} required className="min-h-[120px] rounded-xl" placeholder="How can we help?" />
                      </div>
                      <Button type="submit" disabled={submitting} className="w-full rounded-full bg-primary">
                        {submitting ? "Sending..." : <>Send message <Send className="ml-2 h-4 w-4" /></>}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </Reveal>

            <Reveal delay={120}>
              <div className="overflow-hidden rounded-2xl border border-border/70 shadow-sm">
                <iframe
                  title="Lumière Beauty Lounge location"
                  src="https://www.google.com/maps?q=Indiranagar+100+Feet+Road+Bengaluru&output=embed"
                  className="h-72 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
