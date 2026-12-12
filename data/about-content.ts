import { ASSETS, type MediaSrc } from "@/data/assets";

export type ChairFeeling = {
  word: string;
  line: string;
};

export type AboutStory = {
  quote: string;
  shift: string;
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
  chair: {
    label: "What Happens In My Chair",
    intro:
      "This isn't about services or techniques. It's about what you carry when you leave.",
    feelings: [
      {
        word: "Seen",
        line: "Not just your hair — you. Your energy, your story, the version of yourself you're becoming.",
      },
      {
        word: "Heard",
        line: "We talk. Really talk. Your appointment is a conversation, not a checklist.",
      },
      {
        word: "Confident",
        line: "The kind that doesn't need permission. The kind that stays after you leave.",
      },
      {
        word: "Empowered",
        line: "Because looking incredible and living your values aren't opposites.",
      },
      {
        word: "Comfortable",
        line: "Warm chair, warm energy. No performance. Just you.",
      },
    ] as ChairFeeling[],
    visual: ASSETS.gallery[2],
  },
  stories: {
    label: "Real Women, Real Transformations",
    items: [
      {
        quote: "I came in for my hair and left feeling like myself again.",
        shift: "Identity reclaimed.",
        src: ASSETS.gallery[0],
        ariaLabel: "Client transformation moment",
      },
      {
        quote: "This wasn't just an appointment. It felt like a reset.",
        shift: "A full exhale.",
        src: ASSETS.gallery[3],
        ariaLabel: "Client transformation moment",
      },
      {
        quote:
          "For the first time in a long time, I looked in the mirror and loved what I saw.",
        shift: "Self-recognition.",
        src: ASSETS.gallery[5],
        ariaLabel: "Client transformation moment",
      },
    ] as AboutStory[],
  },
  closing: {
    headline: "Your Transformation Starts",
    headlineEm: "Long Before The Mirror.",
    support: "The chair is waiting.",
    bookingUrl: "https://www.veganandboujee.com/hair-lash-lift-services",
  },
} as const;
