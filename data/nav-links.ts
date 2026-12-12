export type NavLink = {
  href: string;
  label: string;
};

export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/sanctuary", label: "Sanctuary" },
  { href: "/train", label: "Train" },
  { href: "/gallery", label: "Gallery" },
];

export const BOOKING_URL =
  "https://www.veganandboujee.com/hair-lash-lift-services";

export const CONTACT_PATH = "/contact";
