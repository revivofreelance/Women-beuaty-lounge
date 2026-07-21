"use client";

import { motion } from "framer-motion";
import { Scissors, Palette, Flower, Crown, Hand, Sparkles } from "lucide-react";
import { getImage } from "@/lib/salon-images";

const CHIPS = [
  { label: "Haircuts", icon: Scissors, img: "galleryHaircut" as const, idx: 5, pos: "top-[12%] right-[6%]", delay: 0 },
  { label: "Balayage", icon: Palette, img: "galleryColor" as const, idx: 7, pos: "top-[28%] right-[18%]", delay: 0.3 },
  { label: "Facials", icon: Flower, img: "facial" as const, idx: 6, pos: "top-[48%] right-[5%]", delay: 0.6 },
  { label: "Bridal", icon: Crown, img: "galleryBridal" as const, idx: 2, pos: "top-[64%] right-[14%]", delay: 0.9 },
  { label: "Nails", icon: Hand, img: "galleryNails" as const, idx: 3, pos: "bottom-[14%] right-[8%]", delay: 1.2 },
];

/** Floating service chips that drift gently over the hero — invites exploration. Hidden on mobile. */
export function FloatingServiceChips() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
      {CHIPS.map((chip) => (
        <motion.div
          key={chip.label}
          className={`absolute ${chip.pos}`}
          initial={{ opacity: 0, scale: 0.6, x: 30 }}
          animate={{
            opacity: 1,
            scale: 1,
            x: 0,
            y: [0, -10, 0],
          }}
          transition={{
            opacity: { delay: chip.delay + 0.5, duration: 0.6 },
            scale: { delay: chip.delay + 0.5, duration: 0.6 },
            x: { delay: chip.delay + 0.5, duration: 0.6 },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: chip.delay },
          }}
        >
          <motion.div
            whileHover={{ scale: 1.1, y: -4 }}
            className="pointer-events-auto flex cursor-pointer items-center gap-2 rounded-full border border-background/30 bg-background/15 p-1.5 pr-3.5 text-background backdrop-blur-md transition-colors hover:bg-background/25"
          >
            <span className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-background/30">
              <img loading="lazy" decoding="async"
                src={getImage(chip.img, chip.idx)}
                alt={chip.label}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="flex items-center gap-1.5 text-sm font-medium">
              <chip.icon className="h-3.5 w-3.5 text-salon-gold" />
              {chip.label}
            </span>
          </motion.div>
        </motion.div>
      ))}

      {/* Decorative sparkle */}
      <motion.div
        className="absolute top-[40%] right-[28%]"
        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
        transition={{ rotate: { duration: 8, repeat: Infinity, ease: "linear" }, scale: { duration: 2, repeat: Infinity } }}
      >
        <Sparkles className="h-5 w-5 text-salon-gold/60" />
      </motion.div>
    </div>
  );
}
