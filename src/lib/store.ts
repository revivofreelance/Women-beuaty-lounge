"use client";

import { create } from "zustand";

export type PageId =
  | "home"
  | "services"
  | "service-detail"
  | "pricing"
  | "team"
  | "stylist-detail"
  | "gallery"
  | "bridal"
  | "packages"
  | "offers"
  | "membership"
  | "about"
  | "blog"
  | "blog-detail"
  | "faq"
  | "contact"
  | "careers";

interface SalonState {
  page: PageId;
  // context ids for detail pages
  serviceSlug: string | null;
  stylistSlug: string | null;
  blogSlug: string | null;
  // booking modal
  bookingOpen: boolean;
  bookingPresetService: string | null;
  bookingPresetStylist: string | null;
  // mobile nav
  mobileNavOpen: boolean;
  // navigation
  navigate: (page: PageId, opts?: Partial<Pick<SalonState, "serviceSlug" | "stylistSlug" | "blogSlug">>) => void;
  openBooking: (preset?: { service?: string; stylist?: string }) => void;
  closeBooking: () => void;
  setMobileNavOpen: (open: boolean) => void;
}

export const useSalonStore = create<SalonState>((set) => ({
  page: "home",
  serviceSlug: null,
  stylistSlug: null,
  blogSlug: null,
  bookingOpen: false,
  bookingPresetService: null,
  bookingPresetStylist: null,
  mobileNavOpen: false,
  navigate: (page, opts) =>
    set({
      page,
      serviceSlug: opts?.serviceSlug ?? null,
      stylistSlug: opts?.stylistSlug ?? null,
      blogSlug: opts?.blogSlug ?? null,
      mobileNavOpen: false,
    }),
  openBooking: (preset) =>
    set({
      bookingOpen: true,
      bookingPresetService: preset?.service ?? null,
      bookingPresetStylist: preset?.stylist ?? null,
    }),
  closeBooking: () => set({ bookingOpen: false }),
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
}));
