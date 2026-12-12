import { TRAIN } from "@/data/train-content";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Reveal } from "@/components/ui/reveal";

export const TrainClosing = (): React.JSX.Element => {
  const { closing } = TRAIN;

  return (
    <section className="tr-closing" aria-labelledby="tr-closing-title">
      <Reveal variant="text">
        <h2 id="tr-closing-title" className="tr-closing-title">
          {closing.headline} <em>{closing.headlineEm}</em>
        </h2>
      </Reveal>
      <Reveal variant="text" delay={1}>
        <p className="tr-closing-support">{closing.support}</p>
      </Reveal>
      <Reveal variant="fade" delay={2}>
        <div className="tr-closing-actions">
          <a href={closing.ctaHref} className="btn-primary motion-glow">
            {closing.cta}
            <ArrowIcon />
          </a>
          <a href={closing.secondaryHref} className="tr-closing-secondary">
            {closing.secondaryCta}
          </a>
        </div>
      </Reveal>
    </section>
  );
};
