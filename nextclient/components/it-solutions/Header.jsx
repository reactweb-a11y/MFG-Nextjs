
"use client";

import React from "react";
import Link from "next/link";
import useHeaderNavigation from "../common/useHeaderNavigation";

const goHome = "/it-solutions";
const goContact = `${goHome}/contact`;

// Add or remove navigation items here.
const nav = [
  { label: "Home", href: goHome },
  { label: "Services", href: `${goHome}/services` },
  { label: "AI Scope", href: `${goHome}/ai-scope` },
  { label: "Government", href: `${goHome}/government` },
  { label: "Work", href: `${goHome}/work` },
  { label: "Process", href: `${goHome}/process` },
];

export default function Header() {
  const {
    pathname, wide, narrow, menuOpen, hovered, setHovered,
    ctaHovered, setCtaHovered, toggleMenu, closeMenu,
  } = useHeaderNavigation(1100);

  // Active navigation
  const isActive = (href) => {
    if (href === goHome) {
      return pathname === goHome || pathname === `${goHome}/`;
    }

    return (
      pathname === href ||
      pathname?.startsWith(`${href}/`)
    );
  };

  // Desktop navigation styling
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
    fontWeight: isActive(href) ? 600 : 500,
    textDecoration: "none",
    whiteSpace: "nowrap",
    transition: "background .2s ease, color .2s ease",
  });

  // Mobile navigation styling
  const mobileNavStyle = (href) => ({
    padding: "14px 12px",
    borderRadius: "6px",
    borderBottom: "1px solid #EDF1F7",
    color: isActive(href) ? "#0D5BD7" : "#0B1220",
    background: isActive(href)
      ? "#EEF3FF"
      : "transparent",
    font: "600 18px 'Outfit', sans-serif",
    textDecoration: "none",
  });

  // CTA styling
  const ctaStyle = {
    padding: "13px 20px",
    background:
      ctaHovered || isActive(goContact)
        ? "#0A4BB5"
        : "#0D5BD7",
    outline: isActive(goContact)
      ? "2px solid #0D5BD7"
      : "none",
    outlineOffset: "3px",
    borderRadius: "10px",
    color: "#fff",
    fontSize: "15px",
    fontWeight: 600,
    display: "flex",
    gap: "10px",
    alignItems: "center",
    justifyContent: "center",
    textDecoration: "none",
    whiteSpace: "nowrap",
    boxShadow: "0 8px 20px rgba(13,91,215,.3)",
    transition: "background .2s ease",
  };

  return (
    <>
      {/* TOP INFORMATION BAR */}

      <div
        style={{
          background: "#0B1220",
          color: "rgba(255,255,255,.75)",
          font: "500 12px/1 'IBM Plex Mono', monospace",
        }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            padding: "10px clamp(18px,4vw,32px)",
            display: "flex",
            flexWrap: "wrap",
            gap: "8px 24px",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px 22px",
              alignItems: "center",
            }}
          >
            <span
              style={{
                display: "flex",
                gap: "8px",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  background: "#00BFA6",
                  boxShadow: "0 0 8px #00BFA6",
                }}
              />

              SAM.gov registration
            </span>

            <span>
              NAICS 541511 · 541512 · 541519
            </span>

            <span>
              Section 508 · NIST 800-53
            </span>
          </div>

          <Link
            href="/"
            style={{
              color: "#FFC400",
              textDecoration: "none",
            }}
          >
            ← Mind Frame Creative Hub
          </Link>
        </div>
      </div>

      {/* MAIN HEADER */}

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
            maxWidth: "1320px",
            margin: "0 auto",
            padding: "16px clamp(18px,4vw,32px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {/* BRAND LOGO */}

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

          {/* DESKTOP NAVIGATION */}

          {wide && (
            <div
              style={{
                display: "flex",
                gap: "18px",
                alignItems: "center",
              }}
            >
              <nav
                aria-label="Main Navigation"
                style={{
                  display: "flex",
                  gap: "4px",
                  flexWrap: "wrap",
                  alignItems: "center",
                  fontSize: "15px",
                  fontWeight: 500,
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

              {/* DESKTOP CTA */}

              <Link
                href={goContact}
                style={ctaStyle}
                aria-current={
                  isActive(goContact)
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
              aria-label={
                menuOpen ? "Close menu" : "Open menu"
              }
              aria-expanded={menuOpen}
              aria-controls="it-mobile-menu"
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
                  transform: menuOpen
                    ? "translateY(7px) rotate(45deg)"
                    : "none",
                  transition: "transform .25s ease",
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

        {/* MOBILE NAVIGATION */}

        {narrow && menuOpen && (
          <nav
            id="it-mobile-menu"
            aria-label="Mobile Navigation"
            style={{
              background: "#fff",
              borderTop: "1px solid #E5E9F2",
              padding: "10px 20px 22px",
              display: "grid",
              gap: "4px",
            }}
          >
            {nav.map((item) => (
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

            {/* MOBILE CTA */}

            <Link
              href={goContact}
              onClick={closeMenu}
              aria-current={
                isActive(goContact)
                  ? "page"
                  : undefined
              }
              style={{
                ...ctaStyle,
                marginTop: "14px",
                padding: "16px",
                fontSize: "16px",
                borderRadius: "10px",
                textAlign: "center",
                boxShadow: "none",
              }}
            >
              Talk to an engineer →
            </Link>
          </nav>
        )}

        {/* BRAND COLOR STRIP */}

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
