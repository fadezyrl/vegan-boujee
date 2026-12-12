"use client";

import { useEffect, useRef } from "react";
import { ASSETS } from "@/data/assets";
import { HERO_COPY } from "@/data/site-content";
import { MediaVisual } from "@/components/ui/media-visual";

const clamp = (value: number): number =>
  value < 0 ? 0 : value > 1 ? 1 : value;

const ease = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const Hero = (): React.JSX.Element => {
  const trackRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const wordARef = useRef<HTMLSpanElement>(null);
  const wordBRef = useRef<HTMLSpanElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const media = mediaRef.current;
    const wordA = wordARef.current;
    const wordB = wordBRef.current;
    const hint = hintRef.current;

    if (!track || !media || !wordA || !wordB || !hint) {
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = reduce ? 1 : 0;
    let current = reduce ? 1 : 0;
    let running = false;
    let frame = 0;

    const readScale = (): number => {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue("--hero-zoom-scale")
        .trim();
      const parsed = Number.parseFloat(raw);
      return Number.isFinite(parsed) ? parsed : 2.4;
    };

    const render = (progress: number): void => {
      const scale = readScale();
      const zoom = ease(clamp(progress / 0.7));
      media.style.transform = `scale(${Math.pow(scale, 1 - zoom).toFixed(4)})`;

      const wordAProgress = ease(clamp((progress - 0.55) / 0.25));
      const wordBProgress = ease(clamp((progress - 0.67) / 0.25));

      wordA.style.opacity = String(wordAProgress);
      wordA.style.transform = `translateY(${((1 - wordAProgress) * 24).toFixed(1)}px)`;
      wordB.style.opacity = String(wordBProgress);
      wordB.style.transform = `translateY(${((1 - wordBProgress) * 24).toFixed(1)}px)`;
      hint.style.opacity = (0.6 * (1 - clamp(progress / 0.06))).toFixed(2);
    };

    const tick = (): void => {
      current += (target - current) * (reduce ? 1 : 0.1);
      if (Math.abs(target - current) < 0.0005) {
        current = target;
      }
      render(current);
      if (current !== target) {
        frame = window.requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const kick = (): void => {
      if (!running) {
        running = true;
        frame = window.requestAnimationFrame(tick);
      }
    };

    const read = (): void => {
      const max = track.offsetHeight - window.innerHeight;
      target = reduce ? 1 : clamp(max > 0 ? window.scrollY / max : 0);
      kick();
    };

    render(current);
    read();

    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  return (
    <div className="hero-track" ref={trackRef}>
      <section className="hero" id="home" aria-label="Vegan and Boujee">
        <div className="hero-media">
          <div className="hero-media-zoom" ref={mediaRef}>
            <MediaVisual
              src={ASSETS.hero}
              ariaLabel={HERO_COPY.videoAria}
              priority
              className="hero-media-el"
            />
          </div>
        </div>

        <h1 className="hero-word" aria-label="Vegan & Boujee">
          <span className="hero-word-a" ref={wordARef}>
            {HERO_COPY.brandPrimary}
          </span>
          <span className="hero-word-b" ref={wordBRef}>
            {HERO_COPY.brandConnector} {HERO_COPY.brandSecondary}
          </span>
        </h1>

        <div className="hero-hint" ref={hintRef} aria-hidden>
          {HERO_COPY.scrollLabel}
        </div>
      </section>
    </div>
  );
};
