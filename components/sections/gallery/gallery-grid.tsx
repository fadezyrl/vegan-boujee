import { GALLERY } from "@/data/gallery-content";
import { MediaVisual } from "@/components/ui/media-visual";

export const GalleryGrid = (): React.JSX.Element => {
  return (
    <section className="gl-grid-section" aria-label="Work gallery">
      <div className="gl-grid">
        {GALLERY.photos.map((photo, index) => (
          <figure key={`${photo.src}-${index}`} className="gl-grid-item">
            <div className="gl-grid-frame interactive-media">
              <MediaVisual
                src={photo.src}
                ariaLabel={photo.ariaLabel}
                priority={index < 6}
              />
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
};
