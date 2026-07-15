"use client";

import { useEffect } from "react";
import { useSalonStore } from "@/lib/store";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { FloatingButtons } from "@/components/site/floating-buttons";
import { BookingModal } from "@/components/site/booking-modal";
import { HomePage } from "@/components/pages/home-page";
import { ServicesPage } from "@/components/pages/services-page";
import { ServiceDetailPage } from "@/components/pages/service-detail-page";
import { PricingPage } from "@/components/pages/pricing-page";
import { TeamPage } from "@/components/pages/team-page";
import { StylistDetailPage } from "@/components/pages/stylist-detail-page";
import { GalleryPage } from "@/components/pages/gallery-page";
import { BridalPage } from "@/components/pages/bridal-page";
import { PackagesPage } from "@/components/pages/packages-page";
import { OffersPage } from "@/components/pages/offers-page";
import { MembershipPage } from "@/components/pages/membership-page";
import { AboutPage } from "@/components/pages/about-page";
import { BlogPage } from "@/components/pages/blog-page";
import { BlogDetailPage } from "@/components/pages/blog-detail-page";
import { FaqPage } from "@/components/pages/faq-page";
import { ContactPage } from "@/components/pages/contact-page";
import { CareersPage } from "@/components/pages/careers-page";

function CurrentPage() {
  const page = useSalonStore((s) => s.page);
  switch (page) {
    case "home": return <HomePage />;
    case "services": return <ServicesPage />;
    case "service-detail": return <ServiceDetailPage />;
    case "pricing": return <PricingPage />;
    case "team": return <TeamPage />;
    case "stylist-detail": return <StylistDetailPage />;
    case "gallery": return <GalleryPage />;
    case "bridal": return <BridalPage />;
    case "packages": return <PackagesPage />;
    case "offers": return <OffersPage />;
    case "membership": return <MembershipPage />;
    case "about": return <AboutPage />;
    case "blog": return <BlogPage />;
    case "blog-detail": return <BlogDetailPage />;
    case "faq": return <FaqPage />;
    case "contact": return <ContactPage />;
    case "careers": return <CareersPage />;
    default: return <HomePage />;
  }
}

export default function Home() {
  const page = useSalonStore((s) => s.page);

  // Scroll to top whenever the page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <CurrentPage />
      </main>
      <Footer />
      <BookingModal />
      <FloatingButtons />
    </div>
  );
}
