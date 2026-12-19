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
      <footer className="creative-footer-footer">
        <div className="creative-footer-container">
          <div>
            <Link
              href="/creative"
              aria-label="Mind Frame Global Home"
              className="ui-link-3"
            >
              <img
                src="/assets/mind_frame_global-logo.png"
                alt="Mind Frame Global"
                className="ui-brand-logo"
              />
            </Link>
            {"Creative, branding & performance marketing since 2010."}
          </div>
          {pillars.map((p, index) => (
            <React.Fragment key={index}>
              <div>
                <Link
                  href="/creative/services"
                  className="creative-footer-link-2"
                >
                  {p.name}
                </Link>
                {p.items.map((it, index) => (
                  <React.Fragment key={index}>
                    <div>
                      <Link href={it.go} className="creative-footer-link-3">
                        {it.t}
                      </Link>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </React.Fragment>
          ))}
        </div>
        <div className="creative-footer-container-2">
          <span>{"© 2026 Mind Frame Global LLC"}</span>
          <span>{"LinkedIn · Instagram · YouTube · X · Privacy"}</span>
        </div>
      </footer>
    </>
  );
}
