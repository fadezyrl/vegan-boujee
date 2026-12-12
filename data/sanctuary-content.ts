import { ASSETS, type MediaSrc } from "@/data/assets";
import { SALON } from "@/data/salon";

export type SanctuaryOffering = {
  id: string;
  number: string;
  title: string;
  description: string;
  highlights: string[];
  cta: string;
  enquireHref: string;
  visual?: MediaSrc;
  visualAria?: string;
  layout: "atelier" | "image-left" | "image-right";
};

export type SanctuaryAtmosphereItem = {
  src: MediaSrc;
  ariaLabel: string;
};

const enquire = (subject: string): string =>
  `mailto:${SALON.email}?subject=${encodeURIComponent(subject)}`;

export const SANCTUARY = {
  hero: {
    label: "Healing & Wellness",
    title: "VB",
    titleEm: "Sanctuary",
    tagline: "A healing space inside the salon.",
    support:
      "Sound baths, Pilates, and healing gatherings — where beauty meets belonging, and the body gets room to breathe.",
    visual: ASSETS.spaceSoundBath,
    visualAria: "Sound bath space inside the Vegan and Boujee Sanctuary",
    cta: "Explore Offerings",
    ctaHref: "#offerings",
  },
  offeringsLabel: "Inside the Sanctuary",
  offerings: [
    {
      id: "sound-baths",
      number: "01",
      title: "Sound Baths",
      description:
        "Lie back and let vibration do the work. Singing bowls and intentional sound wash through the room so your nervous system can soften, reset, and leave lighter than you arrived.",
      highlights: [
        "Immersive sound healing",
        "Restorative stillness",
        "Open to first-timers",
      ],
      cta: "Enquire About Sound Baths",
      enquireHref: enquire("Sanctuary Enquiry: Sound Baths"),
      visual: ASSETS.sanctuarySingingBowl,
      visualAria: "Singing bowl used for sound baths in the Sanctuary",
      layout: "image-left",
    },
    {
      id: "pilates",
      number: "02",
      title: "Pilates",
      description:
        "Mindful movement that strengthens without rushing. Pilates in the Sanctuary is about presence in the body — breath, alignment, and the quiet confidence that follows.",
      highlights: [
        "Intentional movement",
        "Strength with softness",
        "Held in community",
      ],
      cta: "Enquire About Pilates",
      enquireHref: enquire("Sanctuary Enquiry: Pilates"),
      layout: "atelier",
    },
    {
      id: "healing-gatherings",
      number: "03",
      title: "Healing Gatherings",
      description:
        "Circles for grief, gratitude, and everything in between. Inspired by Chantel’s daughter, Kenae, these gatherings hold space for women to feel, release, and remember they are not alone.",
      highlights: [
        "Grief & Gratitude Gatherings",
        "Shared ritual and belonging",
        "A soft place to land",
      ],
      cta: "Enquire About Gatherings",
      enquireHref: enquire("Sanctuary Enquiry: Healing Gatherings"),
      visual: ASSETS.sanctuaryGathering,
      visualAria: "Healing gathering circle in the Vegan and Boujee Sanctuary",
      layout: "image-right",
    },
  ] as SanctuaryOffering[],
  atmosphere: {
    label: "The Space",
    headline: "Come for the beauty.",
    headlineEm: "Stay for the belonging.",
    support:
      "VB Sanctuary lives inside the salon — a quieter room for sound, movement, and gatherings that care for more than how you look.",
    visuals: [
      {
        src: ASSETS.sanctuaryCircle,
        ariaLabel: "Women gathered in a healing circle in the Sanctuary",
      },
      {
        src: ASSETS.spaceSoundBathMirror,
        ariaLabel: "Sanctuary sound bath room reflected in a mirror",
      },
      {
        src: ASSETS.sanctuarySingingBowlAlt,
        ariaLabel: "Singing bowl detail from a Sanctuary sound bath",
      },
    ] as SanctuaryAtmosphereItem[],
  },
  closing: {
    headline: "Ready to Step Into",
    headlineEm: "the Sanctuary?",
    support:
      "Tell Chantel which offering calls to you — she’ll share upcoming dates, what to expect, and how to join.",
    cta: "Start Your Enquiry",
    ctaHref: enquire("Sanctuary Enquiry: VB Sanctuary"),
    secondaryCta: "Visit Contact",
    secondaryHref: "/contact",
  },
  teaser: {
    label: "VB Sanctuary",
    headline: "Healing lives",
    headlineEm: "here too.",
    body: "Behind the chair is a wellness space for sound baths, Pilates, and healing gatherings — beauty’s quieter counterpart.",
    cta: "Enter the Sanctuary",
    ctaHref: "/sanctuary",
    visual: ASSETS.sanctuaryCircle,
    visualAria: "Healing circle gathering in the Vegan and Boujee Sanctuary",
  },
} as const;
