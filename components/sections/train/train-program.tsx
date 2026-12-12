import type { TrainProgram as TrainProgramType } from "@/data/train-content";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { MediaVisual } from "@/components/ui/media-visual";
import { Reveal } from "@/components/ui/reveal";

type TrainProgramProps = {
  program: TrainProgramType;
};

export const TrainProgram = ({
  program,
}: TrainProgramProps): React.JSX.Element => {
  const isAtelier = program.layout === "atelier";
  const isImageLeft = program.layout === "image-left";

  return (
    <article
      id={program.id}
      className={`tr-program tr-program--${program.layout}`}
      aria-labelledby={`tr-program-${program.id}-title`}
    >
      {program.visual && program.visualAria ? (
        <Reveal
          className={`tr-program-visual${
            program.id === "lash-lift" ? " tr-program-visual--lash-zoom" : ""
          }`}
          variant={isImageLeft ? "image-left" : "image-right"}
          delay={1}
        >
          <MediaVisual src={program.visual} ariaLabel={program.visualAria} />
        </Reveal>
      ) : null}

      <div className="tr-program-body">
        <Reveal variant="text">
          <p
            className={`tr-program-number${isAtelier ? " tr-program-number--light" : ""}`}
          >
            {program.number}
          </p>
        </Reveal>
        <Reveal variant="text" delay={1}>
          <h3
            id={`tr-program-${program.id}-title`}
            className={`tr-program-title${isAtelier ? " tr-program-title--light" : ""}`}
          >
            {program.title}
          </h3>
        </Reveal>
        <Reveal variant="text" delay={2}>
          <div
            className={`tr-program-price${isAtelier ? " tr-program-price--light" : ""}`}
          >
            <span className="tr-program-price-amount">{program.price}</span>
            {program.priceNote ? (
              <span className="tr-program-price-note">{program.priceNote}</span>
            ) : null}
          </div>
        </Reveal>
        <Reveal variant="text" delay={2}>
          <p
            className={`tr-program-copy${isAtelier ? " tr-program-copy--light" : ""}`}
          >
            {program.description}
          </p>
        </Reveal>
        <Reveal delay={3}>
          <ul
            className={`tr-program-formats${isAtelier ? " tr-program-formats--light" : ""}`}
          >
            {program.formats.map((format) => (
              <li key={format}>{format}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal variant="fade" delay={4}>
          <a
            href={program.enquireHref}
            className={
              isAtelier
                ? "btn-outline motion-glow"
                : "btn-primary motion-glow"
            }
          >
            {program.cta}
            <ArrowIcon />
          </a>
        </Reveal>
      </div>

      {isAtelier ? (
        <div className="tr-program-atelier-mark" aria-hidden>
          <span>Permanent</span>
          <span>Jewelry</span>
        </div>
      ) : null}
    </article>
  );
};
