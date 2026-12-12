import Link from "next/link";
import { SANCTUARY } from "@/data/sanctuary-content";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { ImageReveal } from "@/components/ui/image-reveal";
import { MediaVisual } from "@/components/ui/media-visual";
import { Reveal } from "@/components/ui/reveal";

export const SanctuaryTeaser = (): React.JSX.Element => {
  const { teaser } = SANCTUARY;

  return (
    <section className="sn-teaser" id="sanctuary" aria-labelledby="sn-teaser-title">
      <div className="sn-teaser-inner">
        <div className="sn-teaser-text">
          <Reveal variant="text">
            <p className="section-label">{teaser.label}</p>
          </Reveal>
          <Reveal variant="text" delay={1}>
            <h2 id="sn-teaser-title">
              {teaser.headline} <em>{teaser.headlineEm}</em>
            </h2>
          </Reveal>
          <Reveal variant="text" delay={2}>
            <p className="sn-teaser-body">{teaser.body}</p>
          </Reveal>
          <Reveal variant="fade" delay={3}>
            <Link href={teaser.ctaHref} className="btn-primary motion-glow">
              {teaser.cta}
              <ArrowIcon />
            </Link>
          </Reveal>
        </div>

        <ImageReveal
          className="sn-teaser-visual"
          variant="image-right"
          delay={2}
        >
          <div className="sn-teaser-image-wrap interactive-media">
            <MediaVisual
              src={teaser.visual}
              ariaLabel={teaser.visualAria}
            />
          </div>
        </ImageReveal>
      </div>
    </section>
  );
};
