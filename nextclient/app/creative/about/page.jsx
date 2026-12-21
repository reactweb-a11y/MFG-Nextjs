"use client";

import React from "react";
import Link from "next/link";
const stats = [
  {
    v: "16",
    k: "YEARS IN BUSINESS",
  },
  {
    v: "350+",
    k: "SATISFIED CLIENTS",
  },
  {
    v: "810",
    k: "PROJECTS DELIVERED",
  },
  {
    v: "3",
    k: "OFFICES · US & INDIA",
  },
];
const values = [
  {
    t: "Strategy before style.",
    d: "Every concept starts from a business problem, not a mood board.",
  },
  {
    t: "Measure what matters.",
    d: "We agree on outcomes up front and report against them every month.",
  },
  {
    t: "Senior people, start to finish.",
    d: "The strategists in the pitch are the people doing the work.",
  },
];
const offices = [
  {
    role: "US · CALIFORNIA",
    city: "San Ramon",
    addr: "Bishop Ranch 3, 2603 Camino Ramon, Suite 200, San Ramon, CA 94583",
  },
  {
    role: "US · ARIZONA",
    city: "Tempe",
    addr: "740 W University Drive, Tempe, AZ",
  },
  {
    role: "HEAD OFFICE",
    city: "Mumbai",
    addr: "Mumbai, Maharashtra, India",
  },
];
export default function AboutPage() {
  return (
    <>
      <section className="ui-section-dark">
        <div className="creative-about-container">
          <div>
            <div className="ui-eyebrow-teal-3">{"ABOUT · SINCE 2010"}</div>
            <h1 className="creative-about-page-title">
              {"Creative people with an "}
              <span className="ui-text-coral">{"operator's"}</span>
              {" mindset."}
            </h1>
          </div>
          <p className="creative-about-paragraph">
            {
              "Mindframe Global started in Mumbai in 2010 and now works from San Ramon, California and Tempe, Arizona. 350+ clients later, we still measure ourselves by one thing: did the work move the business?"
            }
          </p>
        </div>
      </section>
      <section className="ui-section-white">
        <div className="ui-container-grid-2">
          {stats.map((m, index) => (
            <React.Fragment key={index}>
              <div className="ui-block-6">
                <div className="creative-about-text">{m.v}</div>
                <div className="ui-eyebrow-muted-4">{m.k}</div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>
      <section className="ui-container-56">
        <div className="ui-eyebrow-blue-4">{"WHAT WE BELIEVE"}</div>
        <div className="creative-about-grid">
          {values.map((v, index) => (
            <React.Fragment key={index}>
              <div className="creative-about-block-2">
                <div className="creative-about-text-2">{v.t}</div>
                <div className="creative-about-text-3">{v.d}</div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>
      <section className="creative-about-content-section-3">
        <div className="creative-about-eyebrow-4">{"OFFICES"}</div>
        <div className="creative-about-grid-2">
          {offices.map((o, index) => (
            <React.Fragment key={index}>
              <div className="creative-about-card">
                {/* <div className="creative-about-row">
                  {"[ "}
                  {o.city}
                  {" office photo ]"}
                </div> */}
                <div className="creative-about-block-3">
                  <div className="creative-about-eyebrow-5">{o.role}</div>
                  <div className="creative-about-text-4">{o.city}</div>
                  <div className="creative-about-text-5">{o.addr}</div>
                </div>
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
