import { SERVICES } from "@/data/services-content";
import { MediaVisual } from "@/components/ui/media-visual";
import { Reveal } from "@/components/ui/reveal";

export const ServicesMenu = (): React.JSX.Element => {
  return (
    <div className="sv-menu">
      {SERVICES.categories.map((category, index) => (
        <section
          key={category.id}
          id={category.id}
          className={`sv-menu-category sv-menu-category--${category.layout}`}
          aria-labelledby={`sv-menu-${category.id}-title`}
        >
          <Reveal
            className="sv-menu-visual"
            variant={
              category.layout === "image-left" ? "image-left" : "image-right"
            }
            delay={1}
          >
            <div className="sv-menu-visual-frame interactive-media">
              <MediaVisual
                src={category.visual}
                ariaLabel={category.visualAria}
                priority={index === 0}
              />
            </div>
          </Reveal>

          <div className="sv-menu-body">
            <Reveal delay={(index % 5) as 0 | 1 | 2 | 3 | 4}>
              <h2
                id={`sv-menu-${category.id}-title`}
                className="sv-menu-title"
              >
                {category.title}
              </h2>
            </Reveal>

            <ul className="sv-menu-list">
              {category.items.map((item) => (
                <li key={item.name} className="sv-menu-row">
                  <span className="sv-menu-name">{item.name}</span>
                  <span className="sv-menu-rule" aria-hidden />
                  <span className="sv-menu-price">{item.price}</span>
                </li>
              ))}
            </ul>

            {category.note ? (
              <p className="sv-menu-note">{category.note}</p>
            ) : null}
          </div>
        </section>
      ))}
    </div>
  );
};
