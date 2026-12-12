import Link from "next/link";
import { ABOUT } from "@/data/about-content";
import { MediaVisual } from "@/components/ui/media-visual";
import { Reveal } from "@/components/ui/reveal";

export const AboutOfferings = (): React.JSX.Element => {
  const { offerings } = ABOUT;

  return (
    <section className="ab-offerings" aria-labelledby="ab-offerings-label">
      <div className="ab-offerings-header">
        <Reveal>
          <p
            className="section-label section-label--on-dark"
            id="ab-offerings-label"
          >
            {offerings.label}
          </p>
        </Reveal>
        <Reveal delay={1}>
          <p className="ab-offerings-intro">{offerings.intro}</p>
        </Reveal>
      </div>

      <div className="ab-offerings-grid">
        {offerings.items.map((item, index) => (
          <Reveal
            key={item.title}
            delay={(index % 5) as 0 | 1 | 2 | 3 | 4}
            className="ab-offering"
          >
            <Link href={item.href} className="ab-offering-link">
              <div className="ab-offering-visual">
                <MediaVisual src={item.src} ariaLabel={item.ariaLabel} />
              </div>
              <div className="ab-offering-copy">
                <h3 className="ab-offering-title">{item.title}</h3>
                <p className="ab-offering-fact">{item.fact}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal delay={2}>
        <div className="ab-offerings-actions">
          <Link href={offerings.galleryHref} className="ab-offerings-secondary">
            {offerings.galleryCta}
          </Link>
          <a
            href={offerings.instagramHref}
            className="ab-offerings-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            {offerings.instagramCta}
          </a>
          <Link href={offerings.reserveHref} className="btn-primary motion-glow">
            {offerings.reserveCta}
          </Link>
        </div>
      </Reveal>
    </section>
  );
};
