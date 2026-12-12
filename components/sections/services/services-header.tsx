import { SERVICES } from "@/data/services-content";
import { Reveal } from "@/components/ui/reveal";

export const ServicesHeader = (): React.JSX.Element => {
  const { header } = SERVICES;

  return (
    <header className="sv-header" aria-labelledby="sv-header-title">
      <Reveal variant="text">
        <p className="section-label">{header.label}</p>
      </Reveal>
      <Reveal variant="text" delay={1}>
        <h1 id="sv-header-title" className="sv-header-title">
          {header.headline}
        </h1>
      </Reveal>
      <Reveal variant="text" delay={2}>
        <p className="sv-header-support">{header.support}</p>
      </Reveal>
    </header>
  );
};
