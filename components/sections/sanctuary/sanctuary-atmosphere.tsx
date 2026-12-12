import { SANCTUARY } from "@/data/sanctuary-content";
import { MediaVisual } from "@/components/ui/media-visual";
import { Reveal } from "@/components/ui/reveal";

export const SanctuaryAtmosphere = (): React.JSX.Element => {
  const { atmosphere } = SANCTUARY;

  return (
    <section
      className="sn-atmosphere"
      aria-labelledby="sn-atmosphere-title"
    >
      <div className="sn-atmosphere-copy">
        <Reveal>
          <p className="section-label">{atmosphere.label}</p>
        </Reveal>
        <Reveal variant="text" delay={1}>
          <h2 id="sn-atmosphere-title" className="sn-atmosphere-title">
            {atmosphere.headline} <em>{atmosphere.headlineEm}</em>
          </h2>
        </Reveal>
        <Reveal variant="text" delay={2}>
          <p className="sn-atmosphere-support">{atmosphere.support}</p>
        </Reveal>
      </div>

      <div className="sn-atmosphere-grid">
        {atmosphere.visuals.map((item, index) => {
          const delay = ([1, 2, 3] as const)[index] ?? 3;

          return (
            <Reveal
              key={item.ariaLabel}
              className={`sn-atmosphere-frame sn-atmosphere-frame--${index + 1}`}
              variant="fade"
              delay={delay}
            >
              <MediaVisual src={item.src} ariaLabel={item.ariaLabel} />
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};
