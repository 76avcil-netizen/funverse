"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Parallax background layers driven by GSAP ScrollTrigger.
 * Elements with [data-parallax="0.3"] translate at that speed factor on scroll.
 */
export function useParallax() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const layers = el.querySelectorAll<HTMLElement>("[data-parallax]");
    const ctx = gsap.context(() => {
      layers.forEach((layer) => {
        const speed = parseFloat(layer.dataset.parallax || "0.2");
        gsap.to(layer, {
          yPercent: -120 * speed,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return ref;
}
