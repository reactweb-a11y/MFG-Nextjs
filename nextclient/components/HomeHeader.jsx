
"use client";

import React from "react";
import Link from "next/link";
import useHeaderNavigation from "./common/useHeaderNavigation";

// ========================================
// HEADER CONFIGURATION
// ========================================

const goHome = "/";

const showNavigation = false;
const showCTA = false;

const nav = [
  { label: "Home", href: goHome },
  { label: "Creative Solutions", href: "/creative-solutions" },
  { label: "IT Solutions", href: "/it-solutions" },
];

const cta = {
  label: "Contact Us",
  href: "/contact",
};

export default function HomeHeader() {
  const {
    pathname, wide, narrow, menuOpen, hovered, setHovered,
    ctaHovered, setCtaHovered, toggleMenu, closeMenu,
  } = useHeaderNavigation(1024, { resetCtaOnRoute: false });

  // Active navigation
  const isActive = (href) => {
    if (href === goHome) {
      return pathname === goHome;
    }

    return (
      pathname === href ||
      pathname?.startsWith(`${href}/`)
    );
  };

  const hasNavigation = showNavigation || showCTA;

  // ========================================
  // REUSABLE INLINE STYLES
  // ========================================

  const navStyle = (href) => ({
    padding: "9px 13px",
    borderRadius: "8px",
    color:
      isActive(href) || hovered === href
        ? "#0D5BD7"
        : "#2A3445",
    background:
      isActive(href) || hovered === href
        ? "#EEF3FF"
        : "transparent",
    fontSize: "15px",
    fontWeight: isActive(href) ? 600 : 500,
    textDecoration: "none",
    transition: "background .2s ease, color .2s ease",
    whiteSpace: "nowrap",
  });

  const mobileNavStyle = (href) => ({
    padding: "14px 12px",
    borderRadius: "8px",
    borderBottom: "1px solid #EDF1F7",
    color: isActive(href) ? "#0D5BD7" : "#0B1220",
    background: isActive(href)
      ? "#EEF3FF"
      : "transparent",
    font: "600 18px 'Outfit', sans-serif",
    textDecoration: "none",
  });

  const ctaStyle = {
    padding: "13px 20px",
    background:
      ctaHovered || isActive(cta.href)
        ? "#0A4BB5"
        : "#0D5BD7",
    borderRadius: "10px",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "600",
    display: "flex",
    gap: "10px",
    alignItems: "center",
    justifyContent: "center",
    textDecoration: "none",
    boxShadow: "0 8px 20px rgba(13,91,215,.3)",
    transition: "background .2s ease",
    whiteSpace: "nowrap",
  };

  // ========================================
  // HEADER
  // ========================================

  return (
    <>
      <header
        style={{
          background: "#fff",
          position: "sticky",
          top: "0",
          zIndex: 20,
          boxShadow: "0 1px 0 #E5E9F2",
        }}
      >
        <div
          style={{
            maxWidth: "1440px",
            margin: "0 auto",
            padding: "18px clamp(18px,4vw,36px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {/* ================================
              BRAND LOGO
          ================================ */}

          <Link
            href={goHome}
            onClick={closeMenu}
            aria-label="Mind Frame Global Home"
            style={{
              display: "flex",
              alignItems: "center",
              flexShrink: 0,
              textDecoration: "none",
            }}
          >
            <img
              src="/assets/mind_frame_global-logo.png"
              alt="Mind Frame Global"
              style={{
                width: "clamp(160px,18vw,220px)",
                height: "auto",
                objectFit: "contain",
                display: "block",
              }}
            />
          </Link>

          {/* ================================
              DEFAULT GATEWAY TEXT
          ================================ */}

          {!hasNavigation && (
            <div
              style={{
                font: "500 12px 'IBM Plex Mono', monospace",
                letterSpacing: ".08em",
                color: "#5B6675",
              }}
            >
              CHOOSE YOUR FRAME OF MIND
            </div>
          )}

          {/* ================================
              DESKTOP NAVIGATION
          ================================ */}

          {hasNavigation && wide && (
            <div
              style={{
                display: "flex",
                gap: "18px",
                alignItems: "center",
              }}
            >
              {showNavigation && (
                <nav
                  aria-label="Main Navigation"
                  style={{
                    display: "flex",
                    gap: "4px",
                    flexWrap: "wrap",
                    alignItems: "center",
                    fontSize: "15px",
                    fontWeight: "500",
                  }}
                >
                  {nav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      style={navStyle(item.href)}
                      aria-current={
                        isActive(item.href)
                          ? "page"
                          : undefined
                      }
                      onMouseEnter={() => {
                        setHovered(item.href);
                      }}
                      onMouseLeave={() => {
                        setHovered(null);
                      }}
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
                  style={ctaStyle}
                  aria-current={
                    isActive(cta.href)
                      ? "page"
                      : undefined
                  }
                  onMouseEnter={() => {
                    setCtaHovered(true);
                  }}
                  onMouseLeave={() => {
                    setCtaHovered(false);
                  }}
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
              aria-label={
                menuOpen ? "Close menu" : "Open menu"
              }
              aria-expanded={menuOpen}
              aria-controls="gateway-mobile-menu"
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "10px",
                border: "1.5px solid #D5DDEC",
                background: "transparent",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  width: "20px",
                  height: "2px",
                  background: "#0B1220",
                  borderRadius: "2px",
                  transition: "transform .25s ease",
                  transform: menuOpen
                    ? "translateY(7px) rotate(45deg)"
                    : "none",
                }}
              />

              <span
                style={{
                  width: "20px",
                  height: "2px",
                  background: "#0B1220",
                  borderRadius: "2px",
                  opacity: menuOpen ? 0 : 1,
                  transition: "opacity .25s ease",
                }}
              />

              <span
                style={{
                  width: menuOpen ? "20px" : "14px",
                  height: "2px",
                  background: "#0B1220",
                  borderRadius: "2px",
                  marginLeft: menuOpen ? "0" : "6px",
                  transform: menuOpen
                    ? "translateY(-7px) rotate(-45deg)"
                    : "none",
                  transition: "all .25s ease",
                }}
              />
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
            style={{
              background: "#fff",
              borderTop: "1px solid #E5E9F2",
              padding: "12px 20px 22px",
              display: "grid",
              gap: "4px",
            }}
          >
            {showNavigation &&
              nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  style={mobileNavStyle(item.href)}
                  aria-current={
                    isActive(item.href)
                      ? "page"
                      : undefined
                  }
                >
                  {item.label}
                </Link>
              ))}

            {/* Mobile CTA */}

            {showCTA && (
              <Link
                href={cta.href}
                onClick={closeMenu}
                style={{
                  ...ctaStyle,
                  marginTop: "14px",
                  padding: "16px",
                  textAlign: "center",
                  boxShadow: "none",
                }}
                aria-current={
                  isActive(cta.href)
                    ? "page"
                    : undefined
                }
              >
                {cta.label} →
              </Link>
            )}
          </nav>
        )}

        {/* ================================
            BRAND COLOR STRIP
        ================================ */}

        <div
          aria-hidden="true"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            height: "4px",
          }}
        >
          <span style={{ background: "#0D5BD7" }} />
          <span style={{ background: "#FF5A4D" }} />
          <span style={{ background: "#FFC400" }} />
          <span style={{ background: "#00BFA6" }} />
        </div>
      </header>
    </>
  );
}
