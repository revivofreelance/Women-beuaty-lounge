"use client";

import { useSalonStore, type PageId } from "@/lib/store";
import { salonInfo, serviceCategories, services } from "@/lib/salon-data";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Youtube,
  Sparkles,
  ArrowRight,
  Heart,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";

const quickLinks: { label: string; page: PageId }[] = [
  { label: "Home", page: "home" },
  { label: "About Us", page: "about" },
  { label: "Our Team", page: "team" },
  { label: "Gallery", page: "gallery" },
  { label: "Pricing", page: "pricing" },
  { label: "Packages", page: "packages" },
  { label: "Offers", page: "offers" },
  { label: "Blog & Tips", page: "blog" },
  { label: "FAQs", page: "faq" },
  { label: "Contact", page: "contact" },
];

export function Footer() {
  const { navigate, openBooking } = useSalonStore();
  const [email, setEmail] = useState("");

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success("Thanks for subscribing!", {
      description: "Beauty tips & exclusive offers are on their way.",
    });
    setEmail("");
  };

  return (
    <footer className="mt-auto border-t border-border/60 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        {/* Newsletter */}
        <div className="mb-12 grid gap-6 rounded-3xl bg-background/5 p-6 ring-1 ring-background/10 sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-10">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-background sm:text-3xl">
              Beauty in your inbox
            </h3>
            <p className="mt-2 text-sm text-background/70 sm:text-base">
              Monthly beauty tips, member-only offers and seasonal inspiration. No spam, ever.
            </p>
          </div>
          <form onSubmit={subscribe} className="flex flex-col gap-3 sm:flex-row">
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 border-background/20 bg-background/10 text-background placeholder:text-background/50 focus-visible:ring-background/40"
              aria-label="Email address"
            />
            <Button type="submit" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
              Subscribe
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </form>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:pr-6">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-lg font-semibold">Lumière</span>
                <span className="text-[0.6rem] font-medium uppercase tracking-[0.25em] text-background/60">
                  Beauty Lounge
                </span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-background/70">
              {salonInfo.tagline}. Bengaluru's home for expert hair, skin, bridal, spa & nail
              services since {salonInfo.established}.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a href={salonInfo.social.instagram} aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-background/10 text-background/80 transition-colors hover:bg-primary hover:text-primary-foreground">
                <Instagram className="h-4 w-4" />
              </a>
              <a href={salonInfo.social.facebook} aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full bg-background/10 text-background/80 transition-colors hover:bg-primary hover:text-primary-foreground">
                <Facebook className="h-4 w-4" />
              </a>
              <a href={salonInfo.social.youtube} aria-label="YouTube" className="flex h-9 w-9 items-center justify-center rounded-full bg-background/10 text-background/80 transition-colors hover:bg-primary hover:text-primary-foreground">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-serif text-base font-semibold text-background">Explore</h4>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => navigate(link.page)}
                    className="text-background/70 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-base font-semibold text-background">Top Services</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.filter((s) => s.popular).slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <button
                    onClick={() => navigate("service-detail", { serviceSlug: s.slug })}
                    className="text-left text-background/70 transition-colors hover:text-primary"
                  >
                    {s.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-base font-semibold text-background">Visit Us</h4>
            <ul className="mt-4 space-y-3 text-sm text-background/70">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <span>
                  {salonInfo.address.line1}, {salonInfo.address.line2}
                </span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <a href={`tel:${salonInfo.phoneRaw}`} className="hover:text-primary">
                  {salonInfo.phone}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <a href={`mailto:${salonInfo.email}`} className="hover:text-primary">
                  {salonInfo.email}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <span>Mon–Sat: 10 AM – 8 PM<br />Sun: 9 AM – 6 PM</span>
              </li>
            </ul>
            <Button
              onClick={() => openBooking()}
              size="sm"
              className="mt-5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Book Appointment
            </Button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-background/10 pt-6 text-xs text-background/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Lumière Beauty Lounge. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button className="hover:text-primary">Privacy Policy</button>
            <button className="hover:text-primary">Terms & Conditions</button>
            <span className="flex items-center gap-1">
              Made with <Heart className="h-3 w-3 fill-primary text-primary" /> in Bengaluru
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
