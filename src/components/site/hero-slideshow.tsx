"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface HeroSlideshowProps {
  images: string[];
  alt: string;
  /** ms between crossfades */
  interval?: number;
}

/**
 * Full-bleed crossfading slideshow with a slow Ken Burns zoom.
 * First frame is eager (LCP); the rest mount after hydration.
 */
export function HeroSlideshow({ images, alt, interval = 6500 }: HeroSlideshowProps) {
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    setStarted(true);
    if (images.length < 2) return;
    const id = setInterval(() => setActive((i) => (i + 1) % images.length), interval);
    return () => clearInterval(id);
  }, [images.length, interval]);

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {images.map((src, i) => {
        if (i > 0 && !started) return null;
        const isActive = i === active;
        return (
          <img
            key={src}
            src={src}
            alt={i === 0 ? alt : ""}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={i === 0 ? "high" : "low"}
            aria-hidden={i !== 0}
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-[1800ms] ease-in-out",
              isActive ? "animate-kenburns opacity-100" : "opacity-0"
            )}
          />
        );
      })}
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/55 to-foreground/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent" />
      <div className="grain-overlay" />
    </div>
  );
}
