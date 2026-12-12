"use client";

import { TRAIN } from "@/data/train-content";
import { MediaVisual } from "@/components/ui/media-visual";
import { ParallaxLayer } from "@/components/ui/parallax-layer";
import { Reveal } from "@/components/ui/reveal";

export const TrainHero = (): React.JSX.Element => {
  const { hero } = TRAIN;

  return (
    <section className="tr-hero" aria-labelledby="tr-hero-title">
      <div className="tr-hero-media">
        <ParallaxLayer speed={0.14}>
          <MediaVisual
            src={hero.visual}
            ariaLabel={hero.visualAria}
            priority
          />
        </ParallaxLayer>
        <div className="tr-hero-shade" aria-hidden />
      </div>

      <div className="tr-hero-copy">
        <p className="tr-hero-watermark" aria-hidden>
          Train
        </p>
        <Reveal variant="text">
          <p className="section-label section-label--on-dark">{hero.label}</p>
        </Reveal>
        <Reveal variant="text" delay={1}>
          <h1 id="tr-hero-title" className="tr-hero-title">
            {hero.title} <em>{hero.titleEm}</em>
          </h1>
        </Reveal>
        <Reveal variant="text" delay={2}>
          <p className="tr-hero-tagline">{hero.tagline}</p>
        </Reveal>
        <Reveal variant="text" delay={3}>
          <p className="tr-hero-support">{hero.support}</p>
        </Reveal>
        <Reveal variant="fade" delay={4}>
          <a href={hero.ctaHref} className="btn-primary motion-glow">
            {hero.cta}
          </a>
        </Reveal>
      </div>
    </section>
  );
};
