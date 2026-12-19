"use client";

import React from "react";
import Link from "next/link";
const pillars = [
  {
    n: "01",
    name: "Creative Solutions",
    color: "coral",
    outcome: "ATTENTION",
    line: "Ideas made visible — marks, interfaces, films and print people remember.",
    items: [
      {
        t: "Logo Designing",
        d: "Distinctive marks built to scale from favicon to signage.",
        go: "/creative/services/logo-design",
      },
      {
        t: "UI / UX Designing",
        d: "Research-led interfaces for sites and apps that convert.",
        go: "/creative/services/ui-ux-design",
      },
      {
        t: "Creative Designing",
        d: "Campaign key visuals, social, packaging and collateral.",
        go: "/creative/services/creative-design",
      },
      {
        t: "2D / 3D Animation",
        d: "Explainers and motion systems that make complex simple.",
        go: "/creative/services/2d-3d-animation",
      },
      {
        t: "Corporate Films & TVCs",
        d: "Script-to-screen production for brand films and broadcast.",
        go: "/creative/services/corporate-films-tvcs",
      },
      {
        t: "Print Ads",
        d: "Press, outdoor and point-of-sale that read in a glance.",
        go: "/creative/services/print-advertising",
      },
    ],
  },
  {
    n: "02",
    name: "Branding Solutions",
    color: "blue",
    outcome: "CLARITY",
    line: "Positioning, identity and systems that make every touchpoint unmistakably yours.",
    items: [
      {
        t: "Brand Strategy",
        d: "Positioning, audience insight and a story worth repeating.",
        go: "/creative/services/brand-strategy",
      },
      {
        t: "Brand Identity",
        d: "Visual and verbal identity systems, built to flex.",
        go: "/creative/services/brand-identity",
      },
      {
        t: "Brand Guidelines",
        d: "Clear, usable rules that keep every team on-brand.",
        go: "/creative/services/brand-guidelines",
      },
      {
        t: "Brand Architecture",
        d: "Order for portfolios, sub-brands and acquisitions.",
        go: "/creative/services/brand-architecture",
      },
      {
        t: "Campaign Ideation",
        d: "Big platform ideas that travel across every channel.",
        go: "/creative/services/campaign-ideation",
      },
    ],
  },
  {
    n: "03",
    name: "Performance Marketing",
    color: "teal",
    outcome: "GROWTH",
    line: "Search, social, email and content — engineered for measurable ROI.",
    items: [
      {
        t: "Search Engine Marketing",
        d: "Paid search that captures demand at the right cost.",
        go: "/creative/services/search-engine-marketing",
      },
      {
        t: "Search Engine Optimization",
        d: "Technical, content and local SEO that compounds.",
        go: "/creative/services/search-engine-optimization",
      },
      {
        t: "Social Media Advertising",
        d: "Paid social built on creative testing.",
        go: "/creative/services/social-media-advertising",
      },
      {
        t: "Email Marketing",
        d: "Lifecycle journeys that nurture and retain.",
        go: "/creative/services/email-marketing",
      },
      {
        t: "Content Marketing",
        d: "Editorial programs that earn trust and traffic.",
        go: "/creative/services/content-marketing",
      },
    ],
  },
];
export default function ServicesPage() {
  return (
    <>
      <section className="ui-container-56-2">
        <div className="ui-eyebrow-blue-4">{"SERVICES"}</div>
        <h1 className="creative-services-page-title">
          {"Sixteen services. "}
          <span className="ui-text-coral">{"Three"}</span>
          {" outcomes: clarity, attention, growth."}
        </h1>
      </section>
      <section className="creative-services-content-section">
        {pillars.map((p, index) => (
          <React.Fragment key={index}>
            <div className="creative-services-grid">
              <div className="creative-services-stack">
                <div className="creative-services-row">
                  <span
                    className="creative-services-shape"
                    data-tone={p.color}
                  ></span>
                  <span className="creative-services-label">
                    {p.n}
                    {" — "}
                    {p.outcome}
                  </span>
                </div>
                <div className="creative-services-eyebrow-2">{p.name}</div>
                <div className="creative-services-text">{p.line}</div>
              </div>
              <div className="creative-services-grid-2">
                {p.items.map((it) => (
                  <Link
                    key={it.go}
                    href={it.go}
                    className="creative-services-action-link"
                  >
                    <div className="creative-services-text-2">{it.t}</div>

                    <div className="creative-services-text-3">{it.d}</div>

                    <div className="creative-services-text-4">Learn more →</div>
                  </Link>
                ))}
              </div>
            </div>
          </React.Fragment>
        ))}
      </section>

      <section className="ui-section-2">
        <div className="ui-container-36">
          <div className="ui-decoration-360"></div>
          <div className="ui-decoration-yellow"></div>
          <div className="ui-decoration-blue"></div>
          <div className="ui-decoration-teal"></div>
          <h2 className="ui-section-title-8">
            {"Your brand has a next chapter. Let's write it."}
          </h2>
          <Link
            href="/creative/contact"
            className="ui-button-light-interactive"
          >
            {"Book a free growth audit →"}
          </Link>
        </div>
      </section>
    </>
  );
}
