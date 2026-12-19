"use client";

import React from "react";
import Link from "next/link";
const industries = [
  {
    t: "Healthcare",
    d: "Patient-first brands and compliant campaigns for providers and health systems.",
    l: "/creative/industries/healthcare",
    n: "01",
  },
  {
    t: "Dental",
    d: "Practice branding and local search that fills the appointment book.",
    l: "/creative/industries/dental-marketing",
    n: "02",
  },
  {
    t: "Financial Services",
    d: "Trust-building identity and performance media for lenders, insurers and fintech.",
    l: "/creative/industries/financial-services-marketing",
    n: "03",
  },
  {
    t: "Food & Beverage",
    d: "Menus, packaging, social and OOH that make people hungry.",
    l: "/creative/industries/food-and-beverage-marketing",
    n: "04",
  },
  {
    t: "Real Estate",
    d: "Launch campaigns and lead funnels for developers and brokerages.",
    l: "/creative/industries/real-estate-marketing",
    n: "05",
  },
  {
    t: "FMCG",
    d: "Shelf-ready packaging, TVCs and retail activation.",
    l: "/creative/industries/fmcg-marketing",
    n: "06",
  },
  {
    t: "Startups & SMBs",
    d: "From first logo to Series B brand refresh.",
    l: "/creative/industries/startups-and-smbs-marketing",
    n: "07",
  },
  {
    t: "Non-Profit & Public Sector",
    d: "Awareness campaigns and accessible communications that drive action.",
    l: "/creative/industries/nonprofit-and-public-sector-marketing",
    n: "08",
  },
];
export default function IndustriesPage() {
  return (
    <>
      <section className="ui-container-56-2">
        <div className="ui-eyebrow-blue-4">{"INDUSTRIES"}</div>
        <h1 className="creative-industries-page-title">
          {"We speak your market's language."}
        </h1>
      </section>
      <section className="creative-industries-content-section">
        <div className="creative-industries-grid">
          {industries.map((i, index) => (
            <React.Fragment key={index}>
              <div className="creative-industries-stack">
                <span className="ui-eyebrow-muted">{i.n}</span>
                <div className="creative-industries-eyebrow-2">{i.t}</div>
                <div className="creative-industries-text">{i.d}</div>
                <Link
                  href={i.l}
                  className="creative-industries-talk-to-an-link"
                >
                  {"Talk to an industry lead →"}
                </Link>
              </div>
            </React.Fragment>
          ))}
        </div>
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
