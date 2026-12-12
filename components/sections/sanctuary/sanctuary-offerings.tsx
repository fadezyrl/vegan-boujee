import { SANCTUARY } from "@/data/sanctuary-content";
import { Reveal } from "@/components/ui/reveal";
import { SanctuaryOffering } from "@/components/sections/sanctuary/sanctuary-offering";

export const SanctuaryOfferings = (): React.JSX.Element => {
  return (
    <section
      className="sn-offerings"
      id="offerings"
      aria-labelledby="sn-offerings-label"
    >
      <div className="sn-offerings-header">
        <Reveal>
          <p className="section-label" id="sn-offerings-label">
            {SANCTUARY.offeringsLabel}
          </p>
        </Reveal>
        <Reveal delay={1}>
          <ol className="sn-offerings-index" aria-label="Sanctuary offerings">
            {SANCTUARY.offerings.map((offering) => (
              <li key={offering.id}>
                <a href={`#${offering.id}`}>
                  <span>{offering.number}</span>
                  {offering.title}
                </a>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      <div className="sn-offerings-stack">
        {SANCTUARY.offerings.map((offering) => (
          <SanctuaryOffering key={offering.id} offering={offering} />
        ))}
      </div>
    </section>
  );
};
