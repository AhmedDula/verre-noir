"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FlaconCanvas from "./FlaconCanvas";
import { scents } from "../data/scents";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** The intro plays once per visit; scroll motion is rebuilt on every mount. */
let heroIntroPlayed = false;

function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(["#hero-line-1", "#hero-line-2", "#hero-foot"], { autoAlpha: 1, yPercent: 0 });
      return;
    }

    if (!heroIntroPlayed) {
      const intro = gsap.timeline({
        onComplete: () => {
          heroIntroPlayed = true;
        },
      });

      intro
        .from("#hero-line-1", { yPercent: 115, autoAlpha: 0, duration: 1.1, ease: "expo.out" })
        .from("#hero-line-2", { yPercent: 115, autoAlpha: 0, duration: 1.1, ease: "expo.out" }, "<80%")
        .from("#hero-rule", { scaleX: 0, transformOrigin: "left center", duration: 1, ease: "expo.out" }, "<")
        .from("#hero-foot", { autoAlpha: 0, y: 18, duration: 0.8, ease: "power2.out" }, "<");
    }

    // Scroll: the type drifts apart, the flacon turns under it.
    // These are created on every mount, so returning home keeps the motion.
    gsap.to("#hero-line-1", {
      xPercent: -12,
      ease: "none",
      scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
    });
    gsap.to("#hero-line-2", {
      xPercent: 14,
      ease: "none",
      scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
    });
    gsap.to("#hero-cue", {
      autoAlpha: 0,
      ease: "none",
      scrollTrigger: { trigger: "#hero", start: "top top", end: "30% top", scrub: true },
    });

    // Statement: the sentence opens word by word as you scroll
    gsap.from(".statement-word", {
      autoAlpha: 0.12,
      stagger: 0.4,
      ease: "none",
      scrollTrigger: { trigger: "#statement", start: "top 70%", end: "bottom 60%", scrub: true },
    });
  });

  return (
    <section id="hero" ref={heroRef} className="room relative h-[100svh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <FlaconCanvas tint={scents[0].tint} />
      </div>

      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between px-5 pt-24 pb-8 sm:px-10 sm:pb-12">
        <p id="hero-foot" className="label max-w-[16rem] text-haze">
          Six compositions
          <br />
          One flacon, cut in glass
        </p>

        <div>
          <h1 className="display text-[clamp(2.9rem,9vw,7.6rem)] text-smoke">
            <span id="hero-line-1" className="block">
              Verre
            </span>
            <span id="hero-line-2" className="block pl-[16vw] italic text-gold">
              Noir
            </span>
          </h1>
          <div id="hero-rule" className="mt-6 h-px w-full bg-line" />
          <div className="mt-5 flex items-end justify-between gap-6">
            <p className="body-copy max-w-sm text-sm">
              Fragrance as a closed room. Built as a design concept: nothing here is for sale.
            </p>
            <p id="hero-cue" className="label hidden text-haze sm:block">
              Scroll to turn it
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
