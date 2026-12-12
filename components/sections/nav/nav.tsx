"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { CONTACT_PATH, NAV_LINKS } from "@/data/nav-links";

type NavProps = {
  bookHref?: string;
  tone?: "dark" | "light";
};

const isPageLink = (href: string): boolean =>
  href.startsWith("/") && !href.includes("#");

const isExternalLink = (href: string): boolean => href.startsWith("http");

const isActivePath = (pathname: string, href: string): boolean => {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
};

export const Nav = ({
  bookHref = CONTACT_PATH,
  tone = "dark",
}: NavProps): React.JSX.Element => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = (): void => {
      const y = window.scrollY;
      const delta = y - lastY;

      setScrolled(y > 40);

      if (menuOpen || y < 80) {
        setHidden(false);
      } else if (delta > 6) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastY = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setHidden(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navClassName = [
    "site-nav",
    tone === "light" ? "site-nav--light" : "site-nav--dark",
    scrolled ? "is-scrolled" : "",
    menuOpen ? "is-open" : "",
    hidden ? "is-hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const renderDesktopLink = (
    link: (typeof NAV_LINKS)[number],
  ): React.JSX.Element => {
    const active = isActivePath(pathname, link.href);
    const className = `site-nav__link${active ? " is-active" : ""}`;

    if (isPageLink(link.href)) {
      return (
        <Link
          href={link.href}
          className={className}
          aria-current={active ? "page" : undefined}
        >
          <span className="site-nav__link-label">{link.label}</span>
        </Link>
      );
    }

    return (
      <a href={link.href} className={className}>
        <span className="site-nav__link-label">{link.label}</span>
      </a>
    );
  };

  const renderMobileLink = (
    link: (typeof NAV_LINKS)[number],
    index: number,
  ): React.JSX.Element => {
    const active = isActivePath(pathname, link.href);
    const className = `site-nav__drawer-link${active ? " is-active" : ""}`;
    const indexLabel = String(index + 1).padStart(2, "0");

    if (isPageLink(link.href)) {
      return (
        <Link
          href={link.href}
          className={className}
          aria-current={active ? "page" : undefined}
          onClick={() => setMenuOpen(false)}
        >
          <span className="site-nav__drawer-index" aria-hidden>
            {indexLabel}
          </span>
          <span className="site-nav__drawer-label">{link.label}</span>
        </Link>
      );
    }

    return (
      <a
        href={link.href}
        className={className}
        onClick={() => setMenuOpen(false)}
      >
        <span className="site-nav__drawer-index" aria-hidden>
          {indexLabel}
        </span>
        <span className="site-nav__drawer-label">{link.label}</span>
      </a>
    );
  };

  return (
    <>
      <header className={navClassName}>
        <div className="site-nav__shell" id="main-nav">
          <Link
            href="/"
            className="site-nav__logo"
            aria-label="Vegan & Boujee home"
          >
            <BrandLogo className="site-nav__logo-image" priority />
          </Link>

          <nav className="site-nav__rail" aria-label="Main navigation">
            <ul className="site-nav__links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>{renderDesktopLink(link)}</li>
              ))}
            </ul>
          </nav>

          <div className="site-nav__actions">
            {isExternalLink(bookHref) ? (
              <a
                href={bookHref}
                className="site-nav__cta"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Reserve</span>
              </a>
            ) : (
              <Link href={bookHref} className="site-nav__cta">
                <span>Reserve</span>
              </Link>
            )}

            <button
              type="button"
              className="site-nav__menu"
              aria-expanded={menuOpen}
              aria-controls="site-nav-drawer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="site-nav__menu-lines" aria-hidden>
                <span />
                <span />
              </span>
              <span className="site-nav__menu-text" aria-hidden>
                {menuOpen ? "Close" : "Menu"}
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-nav-drawer"
        className={`site-nav__drawer${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="site-nav__drawer-bg" aria-hidden />
        <div className="site-nav__drawer-inner">
          <p className="site-nav__drawer-kicker">Vegan &amp; Boujee</p>
          <ul className="site-nav__drawer-links">
            {NAV_LINKS.map((link, index) => (
              <li
                key={link.href}
                style={{ transitionDelay: `${80 + index * 45}ms` }}
              >
                {renderMobileLink(link, index)}
              </li>
            ))}
          </ul>

          <div className="site-nav__drawer-foot">
            {isExternalLink(bookHref) ? (
              <a
                href={bookHref}
                className="site-nav__drawer-cta"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                Reserve your chair
              </a>
            ) : (
              <Link
                href={bookHref}
                className="site-nav__drawer-cta"
                onClick={() => setMenuOpen(false)}
              >
                Reserve your chair
              </Link>
            )}
            <p className="site-nav__drawer-note">
              Conscious beauty · Healing sanctuary
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
