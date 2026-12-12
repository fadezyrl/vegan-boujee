import Link from "next/link";
import { GALLERY } from "@/data/gallery-content";
import { Reveal } from "@/components/ui/reveal";

export const GalleryCta = (): React.JSX.Element => {
  const { cta } = GALLERY;

  return (
    <section className="gl-cta" aria-labelledby="gl-cta-title">
      <Reveal variant="text">
        <h2 id="gl-cta-title" className="gl-cta-title">
          {cta.headline}
        </h2>
      </Reveal>
      <Reveal variant="text" delay={1}>
        <p className="gl-cta-support">{cta.support}</p>
      </Reveal>
      <Reveal variant="fade" delay={2}>
        <div className="gl-cta-actions">
          <a
            href={cta.instagramUrl}
            className="btn-primary motion-glow"
            target="_blank"
            rel="noopener noreferrer"
          >
            {cta.instagramLabel}
          </a>
          <Link href={cta.reserveHref} className="gl-cta-secondary">
            {cta.reserveLabel}
          </Link>
        </div>
      </Reveal>
    </section>
  );
};
