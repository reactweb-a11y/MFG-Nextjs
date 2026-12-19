"use client";

import React, { useState } from "react";
import Link from "next/link";
import WorkSection from "../../components/creative/WorkSection";
const pillars = [
  {
    n: "01",
    short: "Creative",
    name: "Creative Solutions",
    color: "coral",
    line: "Ideas made visible — marks, interfaces, films and print people remember.",
    items: [
      {
        t: "Logo Designing",
      },
      {
        t: "UI / UX Designing",
      },
      {
        t: "Creative Designing",
      },
      {
        t: "2D / 3D Animation",
      },
      {
        t: "Corporate Films & TVCs",
      },
      {
        t: "Print Ads",
      },
    ],
  },
  {
    n: "02",
    short: "Branding",
    name: "Branding Solutions",
    color: "blue",
    line: "Positioning, identity and systems that make every touchpoint unmistakably yours.",
    items: [
      {
        t: "Brand Strategy",
      },
      {
        t: "Brand Identity",
      },
      {
        t: "Brand Guidelines",
      },
      {
        t: "Brand Architecture",
      },
      {
        t: "Campaign Ideation",
      },
    ],
  },
  {
    n: "03",
    short: "Performance",
    name: "Performance Marketing",
    color: "teal",
    line: "Search, social, email and content — engineered for measurable ROI.",
    items: [
      {
        t: "Search Engine Marketing",
      },
      {
        t: "Search Engine Optimization",
      },
      {
        t: "Social Media Advertising",
      },
      {
        t: "Email Marketing",
      },
      {
        t: "Content Marketing",
      },
    ],
  },
];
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
const clients = [
  "Microsoft",
  "Dell",
  "Canon",
  "HDFC",
  "Tata Insurance",
  "MakeMyTrip",
  "OYO",
  "Sun Pharma",
  "Haldiram's",
  "PerkinElmer",
];
const phases = [
  {
    n: "01",
    time: "WEEK 1–2",
    title: "Discover",
    body: "Audit your brand, audience, competitors and channels. Agree on the numbers that matter.",
  },
  {
    n: "02",
    time: "WEEK 3–4",
    title: "Define",
    body: "Positioning, creative strategy and a media plan — signed off before production.",
  },
  {
    n: "03",
    time: "WEEK 5+",
    title: "Create",
    body: "Identity, campaigns, film and content, reviewed in short, predictable cycles.",
  },
  {
    n: "04",
    time: "ONGOING",
    title: "Grow",
    body: "Launch, test and optimize. Monthly reporting in plain English.",
  },
];
const industries = [
  {
    t: "Healthcare",
    l: "/creative/industries/healthcare",
  },
  {
    t: "Dental",
    l: "/creative/industries/dental-marketing",
  },
  {
    t: "Financial Services",
    l: "/creative/industries/financial-services-marketing",
  },
  {
    t: "Food & Beverage",
    l: "/creative/industries/food-and-beverage-marketing",
  },
  {
    t: "Real Estate",
    l: "/creative/industries/real-estate-marketing",
  },
  {
    t: "FMCG",
    l: "/creative/industries/fmcg-marketing",
  },
  {
    t: "Startups & SMBs",
    l: "/creative/industries/startups-and-smbs-marketing",
  },
  {
    t: "Non-Profit & Public Sector",
    l: "/creative/industries/nonprofit-and-public-sector-marketing",
  },
];
const plans = {
  brand: {
    title: "Rebrand & launch",
    steps: [
      ["Lead with", "Brand Strategy → Brand Identity"],
      ["Then", "Campaign Ideation + Creative Designing for launch assets"],
      ["Sustain with", "Local SEO and paid social to announce"],
      [
        "First 30 days",
        "Stakeholder interviews, competitor audit, positioning workshop",
      ],
    ],
  },
  leads: {
    title: "Demand & lead generation",
    steps: [
      ["Lead with", "Search Engine Marketing + Social Media Advertising"],
      ["Then", "Landing-page UI/UX and creative testing"],
      ["Sustain with", "Email nurture + Content Marketing"],
      [
        "First 30 days",
        "Tracking audit, keyword map, first 3 ad concepts live",
      ],
    ],
  },
  film: {
    title: "Brand film & awareness",
    steps: [
      ["Lead with", "Campaign Ideation → Corporate Film / TVC"],
      ["Then", "2D/3D cutdowns for social and pre-roll"],
      ["Sustain with", "Paid social + YouTube distribution"],
      ["First 30 days", "Creative brief, 3 scripts, production plan"],
    ],
  },
};
const sampleQueries = [
  "Rebrand our dental group",
  "More leads for our real estate launch",
  "A brand film for our 15th anniversary",
];
export default function HomePage() {
  const [query, setQuery] = useState("");
  const [plan, setPlan] = useState(null);
  function run(value = query) {
    if (typeof value !== "string") value = query;
    if (!value.trim()) return;
    setQuery(value);
    setPlan(
      /film|video|tvc|awareness|story/i.test(value)
        ? plans.film
        : /lead|sales|traffic|seo|ads|patients|grow/i.test(value)
          ? plans.leads
          : plans.brand,
    );
  }
  const onInput = (e) => setQuery(e.target.value);
  const onKey = (e) => {
    if (e.key === "Enter") run();
  };
  const samples = sampleQueries.map((label) => ({
    label,
    pick: () => run(label),
  }));
  const isIdle = !plan;
  const isDone = !!plan;
  const planTitle = plan?.title;
  const planSteps = (plan?.steps || []).map(([k, v]) => ({
    k,
    v,
  }));
  const reset = () => {
    setQuery("");
    setPlan(null);
  };
  return (
    <>
      <section className="ui-section-dark-2">
        <div className="ui-decoration-6"></div>
        <img
          src={"/assets/mf-icon.png"}
          alt={""}
          className="creative-home-brand-icon"
          onError={(e) => e.currentTarget.classList.add("asset-unavailable")}
        />
        <div className="creative-home-container">
          <div>
            <div className="creative-home-eyebrow">
              <span className="ui-text-yellow">{"●"}</span>
              {"CREATIVE · BRANDING · PERFORMANCE"}
            </div>
            <h1 className="creative-home-page-title">
              {"Brands built to be "}
              <span className="ui-text-coral">{"remembered"}</span>
              {" — and measured."}
            </h1>
            <p className="creative-home-paragraph">
              {
                "For 16 years, Mindframe Global has paired strategy, design and performance media to grow brands across healthcare, finance, consumer and the public sector."
              }
            </p>
            <div className="creative-home-row">
              <Link
                href="/creative/contact"
                className="creative-home-book-a-free-link"
              >
                {"Book a free 30-min audit "}
                <span>{"→"}</span>
              </Link>
              <Link
                href="/creative/work"
                className="creative-home-see-case-studies-link"
              >
                {"See case studies"}
              </Link>
            </div>
          </div>
          <>
            <div className={["dk", "creative-home-card"].join(" ")}>
              <div className="creative-home-row-2">
                <span className="creative-home-detail">
                  <span className="creative-home-shape"></span>
                  {"MINDFRAME BRIEF · QUICK PLANNER"}
                </span>
                <span>{"BETA"}</span>
              </div>
              <div className="creative-home-block">
                <div className="creative-home-text">
                  {
                    "Tell us your goal. Get a recommended service mix in seconds."
                  }
                </div>
                <div className="creative-home-row-3">
                  <input
                    value={query}
                    onChange={onInput}
                    onKeyDown={onKey}
                    placeholder={
                      "e.g. Rebrand our dental group before a new location launch"
                    }
                    className="creative-home-input"
                  />
                  <button
                    onClick={run}
                    className="creative-home-plan-it-button"
                    type="button"
                  >
                    {"Plan it ↵"}
                  </button>
                </div>
                <div className="ui-row-wrap-8-2">
                  {samples.map((s, index) => (
                    <React.Fragment key={index}>
                      <button
                        onClick={s.pick}
                        className="creative-home-button"
                        type="button"
                      >
                        {s.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
              </div>
              <div className="creative-home-card-2">
                {isIdle && (
                  <>
                    <div className="creative-home-grid">
                      <div>{"// Your plan will appear here"}</div>
                      <div className="creative-home-grid-2">
                        <span>{"Lead with"}</span>
                        <span className="creative-home-detail-2"></span>
                        <span>{"Then"}</span>
                        <span className="creative-home-shape-2"></span>
                        <span>{"Sustain with"}</span>
                        <span className="creative-home-shape-3"></span>
                        <span>{"First 30 days"}</span>
                        <span className="creative-home-shape-4"></span>
                      </div>
                    </div>
                  </>
                )}

                {isDone && (
                  <>
                    <div className="creative-home-eyebrow-2">
                      {"RECOMMENDED MIX"}
                    </div>
                    <div className="creative-home-text-2">{planTitle}</div>
                    {planSteps.map((st, index) => (
                      <React.Fragment key={index}>
                        <div className="creative-home-grid-3">
                          <span className="creative-home-label">{st.k}</span>
                          <span className="creative-home-highlight-3">
                            {st.v}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                    <>
                      <div className="creative-home-row-5">
                        <Link
                          href="/creative/contact"
                          className="creative-home-send-plan-to-link"
                        >
                          {"Send plan to a strategist →"}
                        </Link>
                        <button
                          onClick={reset}
                          className="creative-home-start-over-button"
                          type="button"
                        >
                          {"Start over"}
                        </button>
                      </div>
                    </>
                  </>
                )}
              </div>
            </div>
          </>
        </div>
      </section>
      <section className="ui-section-white">
        <div className="ui-container-grid-2">
          {stats.map((m, index) => (
            <React.Fragment key={index}>
              <div className="ui-block-6">
                <div className="creative-home-eyebrow-3">{m.v}</div>
                <div className="ui-eyebrow-muted-4">{m.k}</div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>
      <section className="ui-section-white">
        <div className="creative-home-container-3">
          <div>
            <div className="ui-eyebrow-blue-4">
              {"THE IDEA BEHIND THE MARK"}
            </div>
            <h2 className="creative-home-section-title">
              {"From consumer mind to "}
              <span className="ui-text-coral">{"growth."}</span>
            </h2>
            <p className="creative-home-paragraph-2">
              {
                "Layered, open frames that capture consumer signals, decode intent, and turn insight into action. That is the job, and the logo shows it."
              }
            </p>
          </div>
          <div className="creative-home-grid-4">
            <div className="ui-grid">
              <div className="creative-home-text-3">{"01"}</div>
              <div className="creative-home-row-6">
                <span className="creative-home-detail-3"></span>
                <span className="creative-home-detail-4"></span>
                <span className="creative-home-detail-5"></span>
                <span className="creative-home-detail-6"></span>
              </div>
              <div className="creative-home-text-4">
                {"Many consumer signals"}
              </div>
            </div>
            <div className="ui-grid">
              <div className="creative-home-text-5">{"02"}</div>
              <div className="creative-home-card-3"></div>
              <div className="creative-home-text-4">
                {"Clarity & understanding"}
              </div>
            </div>
            <div className="ui-grid">
              <div className="creative-home-text-6">{"03"}</div>
              <div className="creative-home-grid-6">
                <img
                  src={"/assets/mf-icon.png"}
                  alt={""}
                  className="creative-home-brand-icon-2"
                  onError={(e) =>
                    e.currentTarget.classList.add("asset-unavailable")
                  }
                />
              </div>
              <div className="creative-home-text-4">
                {"A strategic frame for growth"}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="ui-section-white">
        <div className="creative-home-container-4">
          <span className="creative-home-label-2">
            {"350+ CLIENTS INCLUDING"}
          </span>
          {clients.map((c, index) => (
            <React.Fragment key={index}>
              <span className="creative-home-label-3">{c}</span>
            </React.Fragment>
          ))}
        </div>
      </section>
      <section className="creative-home-three-disciplines-accountable-section">
        <div className="creative-home-grid-7">
          <div>
            <div className="ui-eyebrow-blue-4">{"01 — WHAT WE DO"}</div>
            <h2 className="creative-home-section-title-2">
              {"Three disciplines. "}
              <span className="ui-text-coral">{"One"}</span>
              {" accountable team."}
            </h2>
          </div>
          <p className="creative-home-paragraph-3">
            {
              "Strategy shapes the brand, creative makes it felt, performance makes it pay back. We run all three under one roof, so nothing gets lost in a hand-off."
            }
          </p>
        </div>
        <div className="creative-home-grid-8">
          {pillars.map((p, index) => (
            <React.Fragment key={index}>
              <Link
                href="/creative/services"
                className="creative-home-action-link"
              >
                <div className="ui-row-between">
                  <span className="ui-eyebrow-muted">{p.n}</span>
                  <span
                    className="creative-home-shape-5"
                    data-tone={p.color}
                  ></span>
                </div>
                <div className="creative-home-eyebrow-6">{p.name}</div>
                <div className="ui-body-copy-muted-15-5-2">{p.line}</div>
                <div className="creative-home-grid-9">
                  {p.items.map((it, index) => (
                    <React.Fragment key={index}>
                      <div className="creative-home-row-8">
                        <span>{it.t}</span>
                        <span className="ui-text">{"→"}</span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                <span className="creative-home-label-5">
                  {"Explore "}
                  {p.short}
                  {" →"}
                </span>
              </Link>
            </React.Fragment>
          ))}
        </div>
      </section>
      <WorkSection />
      <section className="creative-home-a-process-you-section">
        <div className="ui-eyebrow-blue-4">{"03 — HOW WE WORK"}</div>
        <h2 className="creative-home-section-title-3">
          {"A process you can put in a board deck."}
        </h2>
        <div className="creative-home-grid-10">
          {phases.map((p, index) => (
            <React.Fragment key={index}>
              <div className="creative-home-stack">
                <div className="creative-home-row-9">
                  <span className="creative-home-shape-6">{p.n}</span>
                  <span className="creative-home-label-6">{p.time}</span>
                </div>
                <div className="creative-home-text-8">{p.title}</div>
                <div className="creative-home-text-9">{p.body}</div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>
      <section className="creative-home-fluent-in-regulated-section">
        <div className="creative-home-container-5">
          <div>
            <div className="ui-eyebrow-blue-4">{"04 — INDUSTRIES"}</div>
            <h2 className="creative-home-section-title-4">
              {"Fluent in regulated and fast-moving markets."}
            </h2>
            <Link
              href="/creative/industries"
              className="creative-home-view-industries-link"
            >
              {"View industries →"}
            </Link>
          </div>
          <div className="creative-home-row-10">
            {industries.map((i, index) => (
              <React.Fragment key={index}>
                <Link href={i.l} className="creative-home-action-link-2">
                  {i.t}
                </Link>
              </React.Fragment>
            ))}
          </div>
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
