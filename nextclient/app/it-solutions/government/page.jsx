"use client";

import React from "react";
const govCards = [
  {
    k: "NAICS",
    v: "541511 · 541512 · 541519",
    c: "blue",
  },
  {
    k: "UEI / CAGE",
    v: "[ to be added ]",
    c: "teal",
  },
  {
    k: "VEHICLES",
    v: "GSA MAS (target) · state master agreements",
    c: "yellow",
  },
  {
    k: "COMPLIANCE",
    v: "NIST 800-53 · Section 508 · WCAG 2.2 AA",
    c: "coral",
  },
  {
    k: "EXPERIENCE",
    v: "16 years · 810 projects · 350+ clients",
    c: "blue",
  },
  {
    k: "OFFICES",
    v: "San Ramon, CA · Tempe, AZ · Mumbai",
    c: "teal",
  },
];
export default function Page() {
  return (
    <>
      <section id={"gov"} className="ui-container-grid-56">
        <div>
          <div className="ui-eyebrow-blue">{"03 — FOR GOVERNMENT BUYERS"}</div>
          <h2 className="ui-section-title-10">
            {"Easy to find. Easy to vet. Easy to buy."}
          </h2>
          <p className="ui-body-copy-muted-18-5">
            {
              "Everything a contracting officer or program manager needs on one screen, with no sales call required."
            }
          </p>
          <div className="ui-row-wrap-12-3">
            <a
              className="ui-button-primary-interactive-4"
              aria-disabled={"true"}
              title={"Destination not supplied in original design"}
            >
              {"Download capability statement"}
            </a>
            <a
              className="ui-button-light-interactive-3"
              aria-disabled={"true"}
              title={"Destination not supplied in original design"}
            >
              {"Verify on SAM.gov ↗"}
            </a>
          </div>
        </div>
        <div className="ui-grid-adaptive-14">
          {govCards.map((g, index) => (
            <React.Fragment key={index}>
              <div className="ui-stack-10" data-tone={g.c}>
                <span className="ui-eyebrow-muted-7">{g.k}</span>
                <span className="ui-label-5">{g.v}</span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>
    </>
  );
}
