"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger scrubs
 * stay in sync with the smoothed scroll position. Lenis itself honours
 * prefers-reduced-motion and falls back to native scrolling.
 */
function Smooth() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, respectReducedMotion: true });
    const offScroll = lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      offScroll();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}

export default Smooth;
