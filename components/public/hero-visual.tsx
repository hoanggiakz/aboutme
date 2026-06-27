"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function HeroVisual({ imageUrl, title }: { imageUrl?: string | null; title: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-device",
        { opacity: 0, y: 40, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: "power3.out" },
      );
      gsap.to(".hero-sheen", {
        xPercent: 140,
        duration: 2.4,
        ease: "power2.inOut",
        repeat: -1,
        repeatDelay: 4,
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-xl">
      <div className="hero-device relative aspect-[4/3] overflow-hidden rounded-[2rem] border bg-muted shadow-2xl shadow-black/10 dark:shadow-black/40">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="h-full w-full object-cover"
            loading="eager"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[linear-gradient(135deg,#f8fafc,#dbeafe,#f5f5f5)] text-7xl font-semibold text-black/20 dark:bg-[linear-gradient(135deg,#111,#1f2937,#0a0a0a)] dark:text-white/20">
            {title.slice(0, 1)}
          </div>
        )}
        <div className="hero-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 rotate-12 bg-white/25 blur-xl" />
      </div>
    </div>
  );
}
