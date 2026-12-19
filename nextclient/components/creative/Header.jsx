"use client";

import Link from "next/link";
import useHeaderNavigation from "../common/useHeaderNavigation";
const goHome = "/creative";
const goContact = `${goHome}/contact`;

// Add or remove navigation items here.
const nav = [
  {
    label: "Home",
    href: goHome,
  },
  {
    label: "Services",
    href: `${goHome}/services`,
  },
  {
    label: "Our Work",
    href: `${goHome}/work`,
  },
  {
    label: "Industries",
    href: `${goHome}/industries`,
  },
  {
    label: "About Us",
    href: `${goHome}/about`,
  },
  {
    label: "Contact",
    href: goContact,
  },
];
export default function Header() {
  const { pathname, wide, narrow, menuOpen, toggleMenu, closeMenu } =
    useHeaderNavigation(1100);

  // Active navigation
  const isActive = (href) => {
    if (href === goHome) {
      return pathname === goHome || pathname === `${goHome}/`;
    }
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <>
      {/* TOP INFORMATION BAR */}

      <div className="creative-header-eyebrow">
        <div className="creative-header-container">
          <div className="creative-header-row">
            <span>EST. 2010</span>

            <span>SAN RAMON, CA · TEMPE, AZ · MUMBAI</span>
          </div>

          <Link href="/" className="ui-link-yellow">
            ← Mind Frame Creative Hub
          </Link>
        </div>
      </div>

      {/* MAIN HEADER */}

      <header className="creative-header-header">
        <div className="creative-header-container-2">
          {/* BRAND LOGO */}

          <Link
            href={goHome}
            onClick={closeMenu}
            aria-label="Mind Frame Global Home"
            className="creative-header-link"
          >
            <img
              src="/assets/mind_frame_global-logo.png"
              alt="Mind Frame Global"
              className="ui-brand-logo"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}

          {wide && (
            <div className="ui-row-center-18">
              <nav
                aria-label="Main Navigation"
                className="creative-header-main-navigation"
              >
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="creative-header-nav-link"
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* DESKTOP CTA */}

              <Link href={goContact} className="creative-header-cta">
                Book a free growth audit
                <span>→</span>
              </Link>
            </div>
          )}

          {/* MOBILE HAMBURGER */}

          {narrow && (
            <button
              type="button"
              onClick={toggleMenu}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="creative-mobile-menu"
              className="creative-header-button"
            >
              <span className="creative-header-shape" data-open={menuOpen} />

              <span className="creative-header-shape-2" data-open={menuOpen} />

              <span className="creative-header-shape-3" data-open={menuOpen} />
            </button>
          )}
        </div>

        {/* MOBILE NAVIGATION */}

        {narrow && menuOpen && (
          <nav
            id="creative-mobile-menu"
            aria-label="Mobile Navigation"
            className="creative-header-mobile-navigation"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="creative-header-mobile-link"
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}

            {/* MOBILE CTA */}

            <Link
              href={goContact}
              onClick={closeMenu}
              className="creative-header-mobile-cta"
            >
              Book a free growth audit →
            </Link>
          </nav>
        )}

        {/* BRAND COLOR STRIP */}

        <div aria-hidden="true" className="ui-grid-6">
          <span className="ui-detail-2" />
          <span className="ui-detail-3" />
          <span className="ui-detail-4" />
          <span className="ui-detail-5" />
        </div>
      </header>
    </>
  );
}
