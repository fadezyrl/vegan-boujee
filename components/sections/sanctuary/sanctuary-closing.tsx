import { SANCTUARY } from "@/data/sanctuary-content";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Reveal } from "@/components/ui/reveal";

export const SanctuaryClosing = (): React.JSX.Element => {
  const { closing } = SANCTUARY;

  return (
    <section className="sn-closing" aria-labelledby="sn-closing-title">
      <Reveal variant="text">
        <h2 id="sn-closing-title" className="sn-closing-title">
          {closing.headline} <em>{closing.headlineEm}</em>
        </h2>
      </Reveal>
      <Reveal variant="text" delay={1}>
        <p className="sn-closing-support">{closing.support}</p>
      </Reveal>
      <Reveal variant="fade" delay={2}>
        <div className="sn-closing-actions">
          <a href={closing.ctaHref} className="btn-primary motion-glow">
            {closing.cta}
            <ArrowIcon />
          </a>
          <a href={closing.secondaryHref} className="sn-closing-secondary">
            {closing.secondaryCta}
          </a>
        </div>
      </Reveal>
    </section>
  );
};
