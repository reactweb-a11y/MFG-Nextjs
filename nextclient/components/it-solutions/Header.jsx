"use client";

import Link from "next/link";
import useHeaderNavigation from "../common/useHeaderNavigation";
const goHome = "/it-solutions";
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
    label: "Quick Scope",
    href: `${goHome}/ai-scope`,
  },
  {
    label: "Government",
    href: `${goHome}/government`,
  },
  {
    label: "Work",
    href: `${goHome}/work`,
  },
  {
    label: "Process",
    href: `${goHome}/process`,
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

      <div className="it-header-text">
        <div className="it-header-container">
          <div className="it-header-row">
            <span className="ui-row-center-8-2">
              <span className="it-header-shape" />
              SAM.gov registration
            </span>

            <span>NAICS 541511 · 541512 · 541519</span>

            <span>Section 508 · NIST 800-53</span>
          </div>

          <Link href="/" className="ui-link-yellow">
            ← Mind Frame Creative Hub
          </Link>
        </div>
      </div>

      {/* MAIN HEADER */}

      <header className="ui-header-white">
        <div className="it-header-container-2">
          {/* BRAND LOGO */}

          <Link
            href={goHome}
            onClick={closeMenu}
            aria-label="Mind Frame Global Home"
            className="ui-link"
          >
            <img
              src="/assets/mind_frame_global-logo.png"
              alt="Mind Frame Global"
              className="ui-brand-logo-2"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}

          {wide && (
            <div className="ui-row-center-18">
              <nav aria-label="Main Navigation" className="ui-row-center-4">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="it-header-nav-link"
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* DESKTOP CTA */}

              <Link
                href={goContact}
                className="it-header-cta"
                aria-current={isActive(goContact) ? "page" : undefined}
              >
                Talk to an engineer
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
              aria-controls="it-mobile-menu"
              className="ui-link-2"
            >
              <span className="it-header-shape-2" data-open={menuOpen} />

              <span className="ui-decoration-dark-20" data-open={menuOpen} />

              <span className="ui-decoration-dark-14" data-open={menuOpen} />
            </button>
          )}
        </div>

        {/* MOBILE NAVIGATION */}

        {narrow && menuOpen && (
          <nav
            id="it-mobile-menu"
            aria-label="Mobile Navigation"
            className="it-header-mobile-navigation"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="it-header-mobile-link"
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}

            {/* MOBILE CTA */}

            <Link
              href={goContact}
              onClick={closeMenu}
              aria-current={isActive(goContact) ? "page" : undefined}
              className="it-header-mobile-cta"
            >
              Talk to an engineer →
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
