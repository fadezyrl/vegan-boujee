import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { InstagramIcon, TikTokIcon } from "@/components/ui/social-icons";
import { CONTACT_PATH } from "@/data/nav-links";
import { SALON, SALON_QUOTE } from "@/data/salon";

type FooterProps = {
  variant?:
    | "home"
    | "about"
    | "services"
    | "contact"
    | "gallery"
    | "train"
    | "sanctuary";
};

type FooterLink = {
  href: string;
  label: string;
  external?: boolean;
};

const homeLinks: FooterLink[] = [
  { href: "/#about", label: "Philosophy" },
  { href: "/services", label: "Services" },
  { href: "/sanctuary", label: "Sanctuary" },
  { href: "/train", label: "Train" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: CONTACT_PATH, label: "Contact" },
];

const aboutLinks: FooterLink[] = [
  { href: "/about#ab-beginning-label", label: "The Beginning" },
  { href: "/about#ab-chair-label", label: "The Experience" },
  { href: "/about#ab-stories-label", label: "Transformations" },
  { href: CONTACT_PATH, label: "Reserve" },
];

const servicesLinks: FooterLink[] = [
  { href: "/services#hair", label: "Hair" },
  { href: "/services#brows-lashes", label: "Brows & Lashes" },
  { href: "/services#beauty-enhancing", label: "Enhancing" },
  { href: "/sanctuary", label: "Sanctuary" },
  { href: "/train", label: "Train" },
  { href: CONTACT_PATH, label: "Consultation" },
];

const contactLinks: FooterLink[] = [
  { href: "/contact#ct-visit-label", label: "Visit" },
  { href: "/contact#ct-note-label", label: "From Chantel" },
  { href: "/services", label: "Services" },
  { href: "/sanctuary", label: "Sanctuary" },
];

const galleryLinks: FooterLink[] = [
  { href: "/gallery#gl-featured-label", label: "Curated" },
  { href: "/gallery#gl-stories-label", label: "Stories" },
  { href: "/gallery#gl-aesthetic-label", label: "Aesthetic" },
  { href: "/gallery#gl-reimagined-label", label: "Reimagined" },
  { href: CONTACT_PATH, label: "Reserve" },
];

const trainLinks: FooterLink[] = [
  { href: "/train#programs", label: "Programs" },
  { href: "/train#permanent-jewelry", label: "Permanent Jewelry" },
  { href: "/train#lash-lift", label: "Lash Lift" },
  { href: "/train#brow-lamination", label: "Brow Lamination" },
  { href: CONTACT_PATH, label: "Enquire" },
];

const sanctuaryLinks: FooterLink[] = [
  { href: "/sanctuary#offerings", label: "Offerings" },
  { href: "/sanctuary#sound-baths", label: "Sound Baths" },
  { href: "/sanctuary#pilates", label: "Pilates" },
  { href: "/sanctuary#healing-gatherings", label: "Healing Gatherings" },
  { href: CONTACT_PATH, label: "Enquire" },
];

const linkSets = {
  home: homeLinks,
  about: aboutLinks,
  services: servicesLinks,
  contact: contactLinks,
  gallery: galleryLinks,
  train: trainLinks,
  sanctuary: sanctuaryLinks,
} as const;

const exploreLabels = {
  home: "Explore",
  about: "In this story",
  services: "Experiences",
  contact: "Continue",
  gallery: "In the journal",
  train: "Programs",
  sanctuary: "Inside Sanctuary",
} as const;

const isAppRoute = (href: string): boolean =>
  href.startsWith("/") && !href.startsWith("/#") && !href.startsWith("http");

const renderLink = (link: FooterLink): React.JSX.Element => {
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer">
        {link.label}
      </a>
    );
  }

  if (isAppRoute(link.href)) {
    return <Link href={link.href}>{link.label}</Link>;
  }

  return <a href={link.href}>{link.label}</a>;
};

export const Footer = ({
  variant = "home",
}: FooterProps): React.JSX.Element => {
  const links = linkSets[variant];
  const exploreLabel = exploreLabels[variant];

  return (
    <footer className="site-footer">
      <div className="site-footer__glow" aria-hidden />
      <div className="site-footer__inner">
        <div className="site-footer__masthead">
          <div className="site-footer__brand">
            <Link
              href="/"
              className="site-footer__logo"
              aria-label="Vegan & Boujee home"
            >
              <BrandLogo className="site-footer__logo-image" />
            </Link>
            <p className="site-footer__kicker">
              Conscious beauty · Healing sanctuary
            </p>
            <blockquote className="site-footer__quote">
              &ldquo;{SALON_QUOTE}&rdquo;
            </blockquote>
          </div>

          <div className="site-footer__reserve">
            <p className="site-footer__reserve-label">Begin here</p>
            <Link href={CONTACT_PATH} className="site-footer__cta">
              Reserve your chair
            </Link>
            <p className="site-footer__reserve-note">
              {SALON.location} · By appointment
            </p>
          </div>
        </div>

        <div className="site-footer__grid">
          <nav className="site-footer__col" aria-label={exploreLabel}>
            <p className="site-footer__col-label">{exploreLabel}</p>
            <ul className="site-footer__links">
              {links.map((link, index) => (
                <li key={`${link.href}-${link.label}`}>
                  <span className="site-footer__index" aria-hidden>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {renderLink(link)}
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__col">
            <p className="site-footer__col-label">Visit</p>
            <ul className="site-footer__meta">
              <li>{SALON.location}</li>
              <li>
                <a href={`mailto:${SALON.email}`}>{SALON.email}</a>
              </li>
              <li>Founded by {SALON.founder}</li>
            </ul>
          </div>

          <div className="site-footer__col">
            <p className="site-footer__col-label">Connect</p>
            <p className="site-footer__handle">{SALON.handle}</p>
            <div className="site-footer__social">
              <a
                href={SALON.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__social-link"
                aria-label="Follow Vegan and Boujee on Instagram"
              >
                <InstagramIcon />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.tiktok.com/@veganandboujee"
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__social-link"
                aria-label="Follow Vegan and Boujee on TikTok"
              >
                <TikTokIcon />
                <span>TikTok</span>
              </a>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copy">
            © {new Date().getFullYear()} {SALON.name}. All rights reserved.
          </p>
          <p className="site-footer__mark" aria-hidden>
            VB
          </p>
        </div>
      </div>
    </footer>
  );
};
