"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { getImage, type SalonImageKey } from "@/lib/salon-images";
import { ArrowRight } from "lucide-react";

const CATEGORIES: { name: string; img: SalonImageKey; idx: number; count: number; desc: string }[] = [
  { name: "Hair", img: "galleryHaircut", idx: 4, count: 6, desc: "Cuts, styling & blow-dries" },
  { name: "Hair Coloring", img: "galleryColor", idx: 8, count: 4, desc: "Global, highlights & balayage" },
  { name: "Hair Treatments", img: "hairTreatment", idx: 7, count: 3, desc: "Keratin, spa & repair" },
  { name: "Skin & Facial", img: "facial", idx: 7, count: 3, desc: "Facials & advanced skincare" },
  { name: "Spa & Massage", img: "spa", idx: 7, count: 3, desc: "Relaxing body therapies" },
  { name: "Makeup", img: "makeup", idx: 3, count: 2, desc: "Party, HD & editorial" },
  { name: "Bridal", img: "bridal", idx: 7, count: 3, desc: "Complete bridal looks" },
  { name: "Nails", img: "galleryNails", idx: 4, count: 3, desc: "Manicure, pedicure & nail art" },
];

/** Interactive category grid — hovering a category reveals a preview image. */
export function CategoryExplorer() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {CATEGORIES.map((cat, i) => (
        <motion.div
          key={cat.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          onHoverStart={() => setActive(cat.name)}
          onHoverEnd={() => setActive(null)}
        >
          <Link
            href="/services"
            className="group relative block aspect-square overflow-hidden rounded-2xl"
          >
            {/* Base label (always visible) */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-secondary/60 p-3 text-center transition-opacity duration-300 group-hover:opacity-0">
              <span className="font-serif text-base font-semibold text-foreground sm:text-lg">{cat.name}</span>
              <span className="mt-1 text-[0.65rem] uppercase tracking-wider text-muted-foreground">{cat.count} services</span>
            </div>

            {/* Hover image reveal */}
            <AnimatePresence>
              {active === cat.name && (
                <motion.div
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0"
                >
                  <img loading="lazy" decoding="async"
                    src={getImage(cat.img, cat.idx)}
                    alt={cat.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/30 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-3 text-background">
                    <span className="font-serif text-base font-semibold">{cat.name}</span>
                    <span className="mt-0.5 text-[0.65rem] text-background/80">{cat.desc}</span>
                    <span className="mt-1.5 flex items-center gap-1 text-[0.65rem] font-medium text-salon-gold">
                      Explore <ArrowRight className="h-2.5 w-2.5" />
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
