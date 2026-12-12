import { ASSETS, type MediaSrc } from "@/data/assets";
import { CONTACT_PATH } from "@/data/nav-links";

export type PricedService = {
  name: string;
  price: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  note?: string;
  items: PricedService[];
  visual: MediaSrc;
  visualAria: string;
  layout: "image-left" | "image-right";
};

export const SERVICES = {
  header: {
    label: "Services",
    headline: "Menu & pricing",
    support: "Vegan and cruelty-free. By appointment in Glendora, CA.",
  },
  categories: [
    {
      id: "hair",
      title: "Hair",
      note: "New color, chemical, and extension clients need a consultation before booking.",
      visual: ASSETS.hairServices,
      visualAria: "Hair color and styling work at Vegan and Boujee",
      layout: "image-left",
      items: [
        { name: "Haircuts", price: "Consult" },
        { name: "Hair Coloring", price: "Consult" },
        { name: "Grey Coverage", price: "Consult" },
        { name: "Balayage", price: "Consult" },
        { name: "Babylights", price: "Consult" },
        { name: "Color Melting", price: "Consult" },
        { name: "Vivid Coloring", price: "Consult" },
        { name: "Hair Extensions", price: "Consult" },
        { name: "Smoothing Treatments", price: "Consult" },
        { name: "Permanent Straightening", price: "Consult" },
        { name: "Hair Repair Treatments", price: "Consult" },
        { name: "Scalp Therapy Treatments", price: "Consult" },
      ],
    },
    {
      id: "brows-lashes",
      title: "Brows & Lashes",
      visual: ASSETS.beautyLashesBrows,
      visualAria: "Lash and brow results at Vegan and Boujee",
      layout: "image-right",
      items: [
        { name: "Brow Lamination + Shape + Tint", price: "$150" },
        { name: "Lash Lift Treatment", price: "$135" },
      ],
    },
    {
      id: "beauty-enhancing",
      title: "Beauty Enhancing",
      note: "Lip blush color correcting may take 3+ sessions and requires consultation.",
      visual: ASSETS.gallery[5],
      visualAria: "Beauty enhancing treatment result",
      layout: "image-left",
      items: [
        { name: "Freckle Tattoos", price: "Consult" },
        { name: "Lip Blush — First Session", price: "$450" },
        { name: "Lip Blush — 6-Week Perfecting", price: "$250" },
        { name: "Lip Contour", price: "Consult" },
      ],
    },
  ] as ServiceCategory[],
  cta: {
    headline: "Ready to book?",
    support: "Reserve a consultation or appointment with Chantel.",
    primary: "Reserve",
    primaryHref: CONTACT_PATH,
    secondary: "Book online",
    secondaryHref: "https://www.veganandboujee.com/hair-lash-lift-services",
  },
} as const;
