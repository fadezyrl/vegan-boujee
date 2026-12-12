import type { SanctuaryOffering as SanctuaryOfferingType } from "@/data/sanctuary-content";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { MediaVisual } from "@/components/ui/media-visual";
import { Reveal } from "@/components/ui/reveal";

type SanctuaryOfferingProps = {
  offering: SanctuaryOfferingType;
};

export const SanctuaryOffering = ({
  offering,
}: SanctuaryOfferingProps): React.JSX.Element => {
  const isAtelier = offering.layout === "atelier";
  const isImageLeft = offering.layout === "image-left";

  return (
    <article
      id={offering.id}
      className={`sn-offering sn-offering--${offering.layout}`}
      aria-labelledby={`sn-offering-${offering.id}-title`}
    >
      {offering.visual && offering.visualAria ? (
        <Reveal
          className="sn-offering-visual"
          variant={isImageLeft ? "image-left" : "image-right"}
          delay={1}
        >
          <MediaVisual
            src={offering.visual}
            ariaLabel={offering.visualAria}
          />
        </Reveal>
      ) : null}

      <div className="sn-offering-body">
        <Reveal variant="text">
          <p
            className={`sn-offering-number${isAtelier ? " sn-offering-number--light" : ""}`}
          >
            {offering.number}
          </p>
        </Reveal>
        <Reveal variant="text" delay={1}>
          <h3
            id={`sn-offering-${offering.id}-title`}
            className={`sn-offering-title${isAtelier ? " sn-offering-title--light" : ""}`}
          >
            {offering.title}
          </h3>
        </Reveal>
        <Reveal variant="text" delay={2}>
          <p
            className={`sn-offering-copy${isAtelier ? " sn-offering-copy--light" : ""}`}
          >
            {offering.description}
          </p>
        </Reveal>
        <Reveal delay={3}>
          <ul
            className={`sn-offering-highlights${isAtelier ? " sn-offering-highlights--light" : ""}`}
          >
            {offering.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal variant="fade" delay={4}>
          <a
            href={offering.enquireHref}
            className={
              isAtelier
                ? "btn-outline motion-glow"
                : "btn-primary motion-glow"
            }
          >
            {offering.cta}
            <ArrowIcon />
          </a>
        </Reveal>
      </div>

      {isAtelier ? (
        <div className="sn-offering-atelier-mark" aria-hidden>
          <span>Move</span>
          <span>with</span>
          <span>intention</span>
        </div>
      ) : null}
    </article>
  );
};
