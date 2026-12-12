import { GALLERY } from "@/data/gallery-content";
import { Reveal } from "@/components/ui/reveal";

export const GalleryHeader = (): React.JSX.Element => {
  const { header } = GALLERY;

  return (
    <header className="gl-header" aria-labelledby="gl-header-title">
      <Reveal variant="text">
        <p className="section-label">{header.label}</p>
      </Reveal>
      <Reveal variant="text" delay={1}>
        <h1 id="gl-header-title" className="gl-header-title">
          {header.headline}
        </h1>
      </Reveal>
      <Reveal variant="text" delay={2}>
        <p className="gl-header-support">{header.support}</p>
      </Reveal>
    </header>
  );
};
