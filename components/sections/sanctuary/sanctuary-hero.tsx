"use client";

import { SANCTUARY } from "@/data/sanctuary-content";
import { MediaVisual } from "@/components/ui/media-visual";
import { ParallaxLayer } from "@/components/ui/parallax-layer";
import { Reveal } from "@/components/ui/reveal";

export const SanctuaryHero = (): React.JSX.Element => {
  const { hero } = SANCTUARY;

  return (
    <section className="sn-hero" aria-labelledby="sn-hero-title">
      <div className="sn-hero-media">
        <ParallaxLayer speed={0.14}>
          <MediaVisual
            src={hero.visual}
            ariaLabel={hero.visualAria}
            priority
          />
        </ParallaxLayer>
        <div className="sn-hero-shade" aria-hidden />
      </div>

      <div className="sn-hero-copy">
        <p className="sn-hero-watermark" aria-hidden>
          Sanctuary
        </p>
        <Reveal variant="text">
          <p className="section-label section-label--on-dark">{hero.label}</p>
        </Reveal>
        <Reveal variant="text" delay={1}>
          <h1 id="sn-hero-title" className="sn-hero-title">
            {hero.title} <em>{hero.titleEm}</em>
          </h1>
        </Reveal>
        <Reveal variant="text" delay={2}>
          <p className="sn-hero-tagline">{hero.tagline}</p>
        </Reveal>
        <Reveal variant="text" delay={3}>
          <p className="sn-hero-support">{hero.support}</p>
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
