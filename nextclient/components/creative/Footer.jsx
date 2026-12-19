"use client";
import React from "react";
import Link from "next/link";

const pillars = [
  {
    name: "Creative Solutions",
    items: [
      {
        t: "Logo Designing",
        go: "/creative/services/logo-design",
      },
      {
        t: "UI / UX Designing",
        go: "/creative/services/ui-ux-design",
      },
      {
        t: "Creative Designing",
        go: "/creative/services/creative-design",
      },
      {
        t: "2D / 3D Animation",
        go: "/creative/services/2d-3d-animation",
      },
      {
        t: "Corporate Films & TVCs",
        go: "/creative/services/corporate-films-tvcs",
      },
      {
        t: "Print Ads",
        go: "/creative/services/print-advertising",
      },
    ],
  },
  {
    name: "Branding Solutions",
    items: [
      {
        t: "Brand Strategy",
        go: "/creative/services/brand-strategy",
      },
      {
        t: "Brand Identity",
        go: "/creative/services/brand-identity",
      },
      {
        t: "Brand Guidelines",
        go: "/creative/services/brand-guidelines",
      },
      {
        t: "Brand Architecture",
        go: "/creative/services/brand-architecture",
      },
      {
        t: "Campaign Ideation",
        go: "/creative/services/campaign-ideation",
      },
    ],
  },
  {
    name: "Performance Marketing",
    items: [
      {
        t: "Search Engine Marketing",
        go: "/creative/services/search-engine-marketing",
      },
      {
        t: "Search Engine Optimization",
        go: "/creative/services/search-engine-optimization",
      },
      {
        t: "Social Media Advertising",
        go: "/creative/services/social-media-advertising",
      },
      {
        t: "Email Marketing",
        go: "/creative/services/email-marketing",
      },
      {
        t: "Content Marketing",
        go: "/creative/services/content-marketing",
      },
    ],
  },
];

export default function Footer() {
  return (
    <>
      <footer
        style={{
          background: "#050D18",
          color: "rgba(255,255,255,.6)",
          marginTop: "auto",
        }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            padding: "64px clamp(18px,4vw,32px) 36px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,200px),1fr))",
            gap: "36px",
            fontSize: "14px",
            lineHeight: "1.9",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "14px",
              }}
            >
              <span
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "10px",
                  background: "#fff",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <img
                  src={"/assets/mf-icon.png"}
                  alt={""}
                  style={{ width: "34px", display: "block" }}
                  onError={(e) => {
                    e.currentTarget.style.visibility = "hidden";
                  }}
                />
              </span>
              <span
                style={{ display: "flex", flexDirection: "column", gap: "5px" }}
              >
                <span style={{ font: "800 18px/1 'Outfit'", color: "#fff" }}>
                  {"MIND FRAME"}
                </span>
                <span
                  style={{
                    font: "500 10px/1 'Outfit'",
                    letterSpacing: ".62em",
                    color: "rgba(255,255,255,.6)",
                  }}
                >
                  {"GLOBAL"}
                </span>
              </span>
            </div>
            {"Creative, branding & performance marketing since 2010."}
          </div>
          {pillars.map((p, index) => (
            <React.Fragment key={index}>
              <div>
                <Link
                  href="/creative/services"
                  style={{
                    color: "#fff",
                    fontWeight: "600",
                    display: "block",
                    marginBottom: "8px",
                  }}
                >
                  {p.name}
                </Link>
                {p.items.map((it, index) => (
                  <React.Fragment key={index}>
                    <div>
                      <Link href={it.go} style={{ color: "inherit" }}>
                        {it.t}
                      </Link>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </React.Fragment>
          ))}
        </div>
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            padding: "20px clamp(18px,4vw,32px) clamp(18px,4vw,32px)",
            borderTop: "1px solid rgba(255,255,255,.08)",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            font: "400 12px 'IBM Plex Mono'",
          }}
        >
          <span>{"© 2026 Mind Frame Global LLC"}</span>
          <span>{"LinkedIn · Instagram · YouTube · X · Privacy"}</span>
        </div>
      </footer>
    </>
  );
}
