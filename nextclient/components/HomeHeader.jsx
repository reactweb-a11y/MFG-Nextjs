"use client";

import Link from "next/link";
import useHeaderNavigation from "./common/useHeaderNavigation";

// ========================================
// HEADER CONFIGURATION
// ========================================

const goHome = "/";
const showNavigation = false;
const showCTA = false;
const nav = [
  {
    label: "Home",
    href: goHome,
  },
  {
    label: "Creative Solutions",
    href: "/creative-solutions",
  },
  {
    label: "IT Solutions",
    href: "/it-solutions",
  },
];
const cta = {
  label: "Contact Us",
  href: "/contact",
};
export default function HomeHeader() {
  const { pathname, wide, narrow, menuOpen, toggleMenu, closeMenu } =
    useHeaderNavigation(1024);

  // Active navigation
  const isActive = (href) => {
    if (href === goHome) {
      return pathname === goHome;
    }
    return pathname === href || pathname?.startsWith(`${href}/`);
  };
  const hasNavigation = showNavigation || showCTA;

  // ========================================
  // NAVIGATION
  // ========================================

  // ========================================
  // HEADER
  // ========================================

  return (
    <>
      <header className="ui-header-white">
        <div className="home-header-container">
          {/* ================================
              BRAND LOGO
           ================================ */}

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

          {/* ================================
              DEFAULT GATEWAY TEXT
           ================================ */}

          {!hasNavigation && (
            <div className="home-header-eyebrow">CHOOSE YOUR FRAME OF MIND</div>
          )}

          {/* ================================
              DESKTOP NAVIGATION
           ================================ */}

          {hasNavigation && wide && (
            <div className="ui-row-center-18">
              {showNavigation && (
                <nav aria-label="Main Navigation" className="ui-row-center-4">
                  {nav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="home-header-nav-link"
                      aria-current={isActive(item.href) ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              )}

              {/* Desktop CTA */}

              {showCTA && (
                <Link
                  href={cta.href}
                  className="home-header-cta"
                  aria-current={isActive(cta.href) ? "page" : undefined}
                >
                  {cta.label}
                  <span>→</span>
                </Link>
              )}
            </div>
          )}

          {/* ================================
              MOBILE HAMBURGER
           ================================ */}

          {hasNavigation && narrow && (
            <button
              type="button"
              onClick={toggleMenu}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="gateway-mobile-menu"
              className="ui-link-2"
            >
              <span className="home-header-shape" data-open={menuOpen} />

              <span className="ui-decoration-dark-20" data-open={menuOpen} />

              <span className="ui-decoration-dark-14" data-open={menuOpen} />
            </button>
          )}
        </div>

        {/* ================================
            MOBILE NAVIGATION
         ================================ */}

        {hasNavigation && narrow && menuOpen && (
          <nav
            id="gateway-mobile-menu"
            aria-label="Mobile Navigation"
            className="home-header-mobile-navigation"
          >
            {showNavigation &&
              nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="home-header-mobile-link"
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}

            {/* Mobile CTA */}

            {showCTA && (
              <Link
                href={cta.href}
                onClick={closeMenu}
                className="home-header-mobile-cta"
                aria-current={isActive(cta.href) ? "page" : undefined}
              >
                {cta.label} →
              </Link>
            )}
          </nav>
        )}

        {/* ================================
            BRAND COLOR STRIP
         ================================ */}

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
