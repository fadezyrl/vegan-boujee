import { TRAIN } from "@/data/train-content";
import { Reveal } from "@/components/ui/reveal";

export const TrainIncludes = (): React.JSX.Element => {
  const { includes } = TRAIN;

  return (
    <section className="tr-includes" aria-labelledby="tr-includes-label">
      <Reveal>
        <p className="section-label" id="tr-includes-label">
          {includes.label}
        </p>
      </Reveal>
      <Reveal delay={1}>
        <ul className="tr-includes-list">
          {includes.items.map((item) => (
            <li key={item} className="tr-includes-item">
              <span className="tr-includes-mark" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
};
