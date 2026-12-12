import { ASSETS, type MediaSrc } from "@/data/assets";
import { CONTACT_PATH } from "@/data/nav-links";
import { SALON } from "@/data/salon";

export type GalleryPhoto = {
  src: MediaSrc;
  ariaLabel: string;
};

export const GALLERY = {
  header: {
    label: "Gallery",
    headline: "Recent work",
    support:
      "A simple look at transformations from the chair — more live on Instagram.",
  },
  photos: [
    { src: ASSETS.hairServices, ariaLabel: "Hair color and styling work" },
    { src: ASSETS.gallery[0], ariaLabel: "Client transformation" },
    { src: ASSETS.gallery[1], ariaLabel: "Client transformation" },
    { src: ASSETS.beautyLashesBrows, ariaLabel: "Lash and brow work" },
    { src: ASSETS.gallery[2], ariaLabel: "Client transformation" },
    { src: ASSETS.clientWork[0], ariaLabel: "Client work from Vegan and Boujee" },
    { src: ASSETS.gallery[3], ariaLabel: "Client transformation" },
    {
      src: ASSETS.trainingLashBrowBeforeAfter,
      ariaLabel: "Lash and brow before and after",
    },
    { src: ASSETS.clientWork[1], ariaLabel: "Client work from Vegan and Boujee" },
    { src: ASSETS.gallery[4], ariaLabel: "Client transformation" },
    { src: ASSETS.clientWork[2], ariaLabel: "Client work from Vegan and Boujee" },
    { src: ASSETS.gallery[5], ariaLabel: "Client transformation" },
    { src: ASSETS.clientWork[3], ariaLabel: "Client work from Vegan and Boujee" },
    { src: ASSETS.gallery[6], ariaLabel: "Client transformation" },
    { src: ASSETS.clientWork[4], ariaLabel: "Client work from Vegan and Boujee" },
    { src: ASSETS.gallery[7], ariaLabel: "Client transformation" },
    { src: ASSETS.clientWork[5], ariaLabel: "Client work from Vegan and Boujee" },
    { src: ASSETS.gallery[8], ariaLabel: "Client transformation" },
    { src: ASSETS.clientWork[6], ariaLabel: "Client work from Vegan and Boujee" },
    { src: ASSETS.clientWork[7], ariaLabel: "Client work from Vegan and Boujee" },
    { src: ASSETS.clientWork[8], ariaLabel: "Client work from Vegan and Boujee" },
    { src: ASSETS.studio, ariaLabel: "Vegan and Boujee studio" },
  ] as GalleryPhoto[],
  cta: {
    headline: "See more on Instagram",
    support: `Follow ${SALON.handle} for daily work, or reserve a chair in ${SALON.location}.`,
    instagramLabel: "Open Instagram",
    instagramUrl: SALON.instagramUrl,
    reserveLabel: "Reserve",
    reserveHref: CONTACT_PATH,
  },
} as const;
