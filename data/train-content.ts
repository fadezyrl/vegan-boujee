import { ASSETS, type MediaSrc } from "@/data/assets";
import { SALON } from "@/data/salon";

export type TrainFormat = string;

export type TrainProgram = {
  id: string;
  number: string;
  title: string;
  price: string;
  priceNote?: string;
  description: string;
  formats: TrainFormat[];
  cta: string;
  enquireHref: string;
  visual?: MediaSrc;
  visualAria?: string;
  layout: "atelier" | "image-left" | "image-right";
};

const enquire = (subject: string): string =>
  `mailto:${SALON.email}?subject=${encodeURIComponent(subject)}`;

export const TRAIN = {
  hero: {
    label: "Education",
    title: "Train With",
    titleEm: "Chantel",
    tagline: "Learn the craft, build your business, and leave certified.",
    support:
      "Hands-on and online certifications taught by Chantel — with the same intentional care she brings to every client in the chair.",
    visual: ASSETS.chantelPortrait,
    visualAria: "Chantel Justene, founder and educator at Vegan and Boujee",
    cta: "View Programs",
    ctaHref: "#programs",
  },
  includes: {
    label: "Every Training Includes",
    items: [
      "Step-by-step instruction",
      "Manuals",
      "Client forms",
      "Insurance info",
      "Product links",
      "Vendor information",
      "Ongoing support",
      "Certification on completion",
    ],
  },
  programsLabel: "Training Programs",
  programs: [
    {
      id: "permanent-jewelry",
      number: "01",
      title: "Permanent Jewelry Training",
      price: "$777 – $1,500",
      description:
        "Everything you need to start offering permanent jewelry, including how to work with different types of chains and bangles. Choose hands-on or online, one-on-one or group. You’ll leave with everything you need to get started.",
      formats: ["Hands-on or online", "One-on-one or group"],
      cta: "Enquire About Jewelry Training",
      enquireHref: enquire("Training Enquiry: Permanent Jewelry"),
      layout: "atelier",
    },
    {
      id: "lash-lift",
      number: "02",
      title: "Lash Lift Training",
      price: "$1,111",
      priceNote: "Kit Included",
      description:
        "Learn how to lift and tint lashes, use solutions safely, and choose the correct rods for each client. Available one-on-one or in a group, hands-on or over Zoom.",
      formats: ["One-on-one or group", "Hands-on or Zoom"],
      cta: "Enquire About Lash Lift Training",
      enquireHref: enquire("Training Enquiry: Lash Lift"),
      visual: ASSETS.beautyLashesBrows,
      visualAria: "Lash lift and brow results from Vegan and Boujee",
      layout: "image-left",
    },
    {
      id: "brow-lamination",
      number: "03",
      title: "Brow Lamination Training",
      price: "$1,111",
      priceNote: "Kit Included",
      description:
        "Learn how to laminate and tint brows, use solutions safely, and shape and wax brows for a polished finish. Available one-on-one or in a group, hands-on or over Zoom.",
      formats: ["One-on-one or group", "Hands-on or Zoom"],
      cta: "Enquire About Brow Training",
      enquireHref: enquire("Training Enquiry: Brow Lamination"),
      visual: ASSETS.trainingLashBrowBeforeAfter,
      visualAria: "Before and after brow lamination and lash lift results",
      layout: "image-right",
    },
  ] as TrainProgram[],
  closing: {
    headline: "Ready to Learn",
    headlineEm: "the Craft?",
    support:
      "Tell Chantel which training you’re drawn to — she’ll guide you through formats, scheduling, and next steps.",
    cta: "Start Your Enquiry",
    ctaHref: enquire("Training Enquiry: Train With Chantel"),
    secondaryCta: "Visit Contact",
    secondaryHref: "/contact",
  },
} as const;
