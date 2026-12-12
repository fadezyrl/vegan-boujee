import Link from "next/link";
import { SERVICES } from "@/data/services-content";
import { Reveal } from "@/components/ui/reveal";

export const ServicesCta = (): React.JSX.Element => {
  const { cta } = SERVICES;

  return (
    <section className="sv-cta" aria-labelledby="sv-cta-title">
      <Reveal variant="text">
        <h2 id="sv-cta-title" className="sv-cta-title">
          {cta.headline}
        </h2>
      </Reveal>
      <Reveal variant="text" delay={1}>
        <p className="sv-cta-support">{cta.support}</p>
      </Reveal>
      <Reveal variant="fade" delay={2}>
        <div className="sv-cta-actions">
          <Link href={cta.primaryHref} className="btn-primary motion-glow">
            {cta.primary}
          </Link>
          <a
            href={cta.secondaryHref}
            className="sv-cta-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            {cta.secondary}
          </a>
        </div>
      </Reveal>
    </section>
  );
};
