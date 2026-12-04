
"use client";

import React from "react";
import Link from "next/link";
import useHeaderNavigation from "../common/useHeaderNavigation";

const goHome = "/creative";
const goContact = `${goHome}/contact`;

// Add or remove navigation items here.
const nav = [
  { label: "Home", href: goHome },
  { label: "Services", href: `${goHome}/services` },
  { label: "Our Work", href: `${goHome}/work` },
  { label: "Industries", href: `${goHome}/industries` },
  { label: "About Us", href: `${goHome}/about` },
  { label: "Contact", href: goContact },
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
    padding: "9px 12px",
    borderRadius: "6px",
    color: isActive(href)
      ? "#FFC400"
      : hovered === href
        ? "#fff"
        : "rgba(255,255,255,.75)",
    background: isActive(href)
      ? "rgba(255,196,0,.10)"
      : hovered === href
        ? "rgba(255,255,255,.06)"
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
    borderBottom: "1px solid rgba(255,255,255,.08)",
    color: isActive(href) ? "#FFC400" : "#fff",
    background: isActive(href)
      ? "rgba(255,196,0,.10)"
      : "transparent",
    font: "600 18px 'Outfit', sans-serif",
    textDecoration: "none",
  });

  // CTA styling
  const ctaStyle = {
    padding: "12px 18px",
    background: ctaHovered ? "#F0B400" : "#FFC400",
    borderRadius: "6px",
    color: "#0B1220",
    fontSize: "14px",
    fontWeight: 600,
    display: "flex",
    gap: "8px",
    alignItems: "center",
    justifyContent: "center",
    textDecoration: "none",
    whiteSpace: "nowrap",
    transition: "background .2s ease",
  };

  return (
    <>
      {/* TOP INFORMATION BAR */}

      <div
        style={{
          background: "#050D18",
          color: "rgba(255,255,255,.7)",
          font: "500 12px/1 'IBM Plex Mono', monospace",
          letterSpacing: ".02em",
        }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            padding: "10px clamp(18px,4vw,32px)",
            display: "flex",
            flexWrap: "wrap",
            gap: "8px 28px",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px 24px",
            }}
          >
            <span>EST. 2010</span>

            <span>
              SAN RAMON, CA · TEMPE, AZ · MUMBAI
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
          background: "#0A1626",
          color: "#fff",
          borderBottom: "1px solid rgba(255,255,255,.08)",
          position: "sticky",
          top: "0",
          zIndex: 20,
        }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            padding: "18px clamp(18px,4vw,32px)",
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
              background: "white",
              borderRadius: "10px",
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
                borderRadius: "10px",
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
                  gap: "6px",
                  flexWrap: "wrap",
                  alignItems: "center",
                  fontSize: "14.5px",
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
                onMouseEnter={() => {
                  setCtaHovered(true);
                }}
                onMouseLeave={() => {
                  setCtaHovered(false);
                }}
              >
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
              aria-label={
                menuOpen ? "Close menu" : "Open menu"
              }
              aria-expanded={menuOpen}
              aria-controls="creative-mobile-menu"
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "10px",
                border: "1.5px solid rgba(255,255,255,.25)",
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
                  background: "#fff",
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
                  background: "#fff",
                  borderRadius: "2px",
                  opacity: menuOpen ? 0 : 1,
                  transition: "opacity .25s ease",
                }}
              />

              <span
                style={{
                  width: menuOpen ? "20px" : "14px",
                  height: "2px",
                  background: "#fff",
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
            id="creative-mobile-menu"
            aria-label="Mobile Navigation"
            style={{
              background: "#0B1220",
              borderTop: "1px solid rgba(255,255,255,.08)",
              padding: "12px 20px 22px",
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
              style={{
                ...ctaStyle,
                marginTop: "14px",
                padding: "16px",
                borderRadius: "8px",
                fontSize: "16px",
                textAlign: "center",
              }}
            >
              Book a free growth audit →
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
