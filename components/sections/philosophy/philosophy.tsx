"use client";

import { ASSETS } from "@/data/assets";
import { PHILOSOPHY_COPY } from "@/data/site-content";
import { ImageReveal } from "@/components/ui/image-reveal";
import { MediaVisual } from "@/components/ui/media-visual";
import { Reveal } from "@/components/ui/reveal";

export const Philosophy = (): React.JSX.Element => {
  return (
    <section className="philosophy" id="about">
      <div className="philosophy-text">
        <Reveal variant="text">
          <h2>
            {PHILOSOPHY_COPY.headlineLead}{" "}
            <em>{PHILOSOPHY_COPY.headlineAccent}</em>.
          </h2>
        </Reveal>
        <Reveal variant="text" delay={1}>
          <p className="philosophy-lead">{PHILOSOPHY_COPY.body}</p>
        </Reveal>
        <Reveal variant="text" delay={2}>
          <blockquote className="philosophy-quote">
            &ldquo;{PHILOSOPHY_COPY.quote}&rdquo;
            <cite>— {PHILOSOPHY_COPY.cite}</cite>
          </blockquote>
        </Reveal>
      </div>
      <ImageReveal className="philosophy-visual" variant="image-right" delay={2}>
        <div className="philosophy-image-wrap">
          <MediaVisual
            src={ASSETS.philosophy}
            ariaLabel={PHILOSOPHY_COPY.imageAria}
            priority
          />
        </div>
      </ImageReveal>
    </section>
  );
};
