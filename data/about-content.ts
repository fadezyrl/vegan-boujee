import { ASSETS, type MediaSrc } from "@/data/assets";
import { CONTACT_PATH } from "@/data/nav-links";
import { SALON } from "@/data/salon";

export type AboutOffering = {
  title: string;
  fact: string;
  href: string;
  src: MediaSrc;
  ariaLabel: string;
};

export const ABOUT = {
  hero: {
    label: "From Chantel",
    headline: "I Didn't Just Build a Salon.",
    headlineEm: "I Built a Space for Women to Come Home to Themselves.",
    support: "Come for the beauty. Stay for the belonging.",
    portrait: ASSETS.founderPortrait,
  },
  beginning: {
    label: "The Beginning",
    chapters: [
      {
        text: "I spent years inside an industry that treated beauty as a transaction: walk in, walk out, next client. No one asked how you felt, only how you looked.",
      },
      {
        text: "And the cruelty behind so many luxury formulas, the disconnect between what we put on our bodies and what we claim to believe, never sat right with me.",
      },
      {
        pullQuote:
          "I wanted a space where vanity and love for all beings can coexist.",
      },
      {
        text: "So I built one. Vegan & Boujee is a luxury salon rooted in conscious beauty, vegan and cruelty-free products, and the kind of personal attention that makes every woman feel she matters.",
      },
      {
        text: "But beauty was only the beginning. Behind the salon is VB Sanctuary, a healing space for sound baths, Pilates, and Grief & Gratitude Gatherings. These gatherings were inspired by my daughter, Kenae, and the love that grief leaves behind.",
      },
      {
        text: "Come for the beauty. Stay for the belonging.",
      },
    ],
    visual: ASSETS.sanctuaryGathering,
    visualAria:
      "Grief and Gratitude Gathering in the Vegan and Boujee Sanctuary",
  },
  offerings: {
    label: "What We Offer",
    intro:
      "Four real pillars of the business. See the work in Gallery, or reserve a chair.",
    items: [
      {
        title: "Hair",
        fact: "Cuts, dimensional color, grey coverage, extensions, and repair — customized in consultation.",
        href: "/services#hair",
        src: ASSETS.hairServices,
        ariaLabel: "Hair services at Vegan and Boujee",
      },
      {
        title: "Lashes & Brows",
        fact: "Lash lifts, brow lamination, shaping, and tint — refined enhancements that last about six weeks.",
        href: "/services#brows-lashes",
        src: ASSETS.beautyLashesBrows,
        ariaLabel: "Lash and brow services at Vegan and Boujee",
      },
      {
        title: "VB Sanctuary",
        fact: "A healing space inside the salon for sound baths, Pilates, and Grief & Gratitude gatherings.",
        href: "/sanctuary",
        src: ASSETS.spaceSoundBath,
        ariaLabel: "VB Sanctuary sound bath space",
      },
      {
        title: "Train With Chantel",
        fact: "Hands-on and online certifications in permanent jewelry, lash lift, and brow lamination.",
        href: "/train",
        src: ASSETS.trainingLashBrowBeforeAfter,
        ariaLabel: "Training results from Vegan and Boujee education",
      },
    ] as AboutOffering[],
    galleryCta: "See the gallery",
    galleryHref: "/gallery",
    instagramCta: "Follow on Instagram",
    instagramHref: SALON.instagramUrl,
    reserveCta: "Reserve",
    reserveHref: CONTACT_PATH,
  },
} as const;
