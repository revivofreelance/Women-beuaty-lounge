"use client";

import { useEffect, useState } from "react";
import { useSalonStore, type PageId } from "@/lib/store";
import { serviceCategories, services } from "@/lib/salon-data";
import { cn } from "@/lib/utils";
import {
  Menu,
  X,
  Phone,
  CalendarHeart,
  ChevronDown,
  Scissors,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface NavItem {
  label: string;
  page: PageId;
  children?: { label: string; page: PageId; description?: string }[];
}

const navItems: NavItem[] = [
  { label: "Home", page: "home" },
  {
    label: "Services",
    page: "services",
    children: serviceCategories.slice(0, 8).map((c) => ({
      label: c.name,
      page: "services" as PageId,
      description: c.blurb,
    })),
  },
  { label: "Bridal", page: "bridal" },
  { label: "Gallery", page: "gallery" },
  {
    label: "Pricing",
    page: "pricing",
    children: [
      { label: "Service Pricing", page: "pricing", description: "Transparent à la carte prices" },
      { label: "Packages", page: "packages", description: "Curated bundles & savings" },
      { label: "Offers", page: "offers", description: "Current promotions & discounts" },
      { label: "Membership", page: "membership", description: "Member perks & monthly plans" },
    ],
  },
  { label: "Team", page: "team" },
  {
    label: "About",
    page: "about",
    children: [
      { label: "Our Story", page: "about", description: "Meet Lumière Beauty Lounge" },
      { label: "Beauty Tips & Blog", page: "blog", description: "Expert guides & trends" },
      { label: "FAQs", page: "faq", description: "Answers to common questions" },
      { label: "Careers", page: "careers", description: "Join our team" },
    ],
  },
  { label: "Contact", page: "contact" },
];

function Logo({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group flex items-center gap-2.5"
      aria-label="Lumière Beauty Lounge — home"
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
        <Sparkles className="h-5 w-5" />
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-salon-gold ring-2 ring-background" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-lg font-semibold tracking-tight text-foreground">
          Lumière
        </span>
        <span className="text-[0.6rem] font-medium uppercase tracking-[0.25em] text-muted-foreground">
          Beauty Lounge
        </span>
      </span>
    </button>
  );
}

export function Header() {
  const { navigate, openBooking, page } = useSalonStore();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (p: PageId) => {
    navigate(p);
    setOpenMenu(null);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-md shadow-sm border-b border-border/60"
          : "bg-background/40 backdrop-blur-sm border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        <Logo onClick={() => go("home")} />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && setOpenMenu(item.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                onClick={() => go(item.page)}
                className={cn(
                  "flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  page === item.page || (item.children?.some((c) => c.page === page) && (item.label === "Pricing" || item.label === "About"))
                    ? "text-primary"
                    : "text-foreground/75 hover:text-primary"
                )}
              >
                {item.label}
                {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
              </button>
              {item.children && openMenu === item.label && (
                <div className="absolute left-0 top-full pt-2">
                  <div className="w-72 overflow-hidden rounded-2xl border border-border/70 bg-card p-2 shadow-xl shadow-black/5 animate-fade-in">
                    {item.children.map((child) => (
                      <button
                        key={child.label}
                        onClick={() => go(child.page)}
                        className="flex w-full flex-col items-start gap-0.5 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-secondary"
                      >
                        <span className="text-sm font-semibold text-foreground">{child.label}</span>
                        {child.description && (
                          <span className="text-xs text-muted-foreground">{child.description}</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <a
            href="tel:+918045678900"
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-primary md:flex"
          >
            <Phone className="h-4 w-4 text-primary" />
            <span className="hidden xl:inline">Call us</span>
          </a>
          <Button
            onClick={() => openBooking()}
            className="hidden rounded-full bg-primary px-5 text-sm shadow-sm transition-all hover:bg-primary/90 hover:shadow-md sm:inline-flex"
          >
            <CalendarHeart className="mr-1.5 h-4 w-4" />
            Book Now
          </Button>

          {/* Mobile trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm overflow-y-auto p-0">
              <SheetHeader className="border-b border-border/60 px-5 py-4">
                <SheetTitle asChild>
                  <div>
                    <Logo onClick={() => { go("home"); setMobileOpen(false); }} />
                  </div>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col px-3 py-3">
                {navItems.map((item) => (
                  <div key={item.label} className="border-b border-border/40 last:border-0">
                    <button
                      onClick={() => { go(item.page); setMobileOpen(false); }}
                      className={cn(
                        "flex w-full items-center justify-between py-3.5 px-3 text-left text-base font-medium rounded-lg transition-colors hover:bg-secondary",
                        page === item.page && "text-primary"
                      )}
                    >
                      {item.label}
                      <Scissors className="h-3.5 w-3.5 text-primary/40" />
                    </button>
                    {item.children && (
                      <div className="pb-2 pl-4">
                        {item.children.map((child) => (
                          <button
                            key={child.label}
                            onClick={() => { go(child.page); setMobileOpen(false); }}
                            className="block w-full py-2 px-3 text-left text-sm text-muted-foreground transition-colors hover:text-primary"
                          >
                            {child.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="mt-4 flex flex-col gap-2 px-2">
                  <Button
                    onClick={() => { openBooking(); setMobileOpen(false); }}
                    className="w-full rounded-full bg-primary"
                  >
                    <CalendarHeart className="mr-1.5 h-4 w-4" />
                    Book Appointment
                  </Button>
                  <a href="tel:+918045678900">
                    <Button variant="outline" className="w-full rounded-full">
                      <Phone className="mr-1.5 h-4 w-4" />
                      +91 80 4567 8900
                    </Button>
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
