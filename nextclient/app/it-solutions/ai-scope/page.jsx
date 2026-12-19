"use client";

import React, { useState } from "react";
import Link from "next/link";
const plans = {
  mod: {
    title: "Legacy system modernization",
    steps: [
      [
        "APPROACH",
        "Phased migration to cloud-native services with zero-downtime cutover",
      ],
      [
        "TEAM",
        "Delivery lead, architect, 3 engineers, UX researcher, 508 specialist",
      ],
      ["TIMELINE", "Discovery 4 wks → MVP 12 wks → phased rollout"],
      ["COMPLIANCE", "NIST 800-53 Moderate, WCAG 2.2 AA, ATO support"],
      ["VEHICLE", "Small-business set-aside or GSA MAS"],
    ],
  },
  sec: {
    title: "Cloud migration & cyber hardening",
    steps: [
      ["APPROACH", "Assess → landing zone → migrate in waves → monitor"],
      ["TEAM", "Cloud architect, DevSecOps engineers, security analyst"],
      ["TIMELINE", "Assessment 3 wks → 6-week migration waves"],
      ["COMPLIANCE", "FedRAMP-aligned, NIST 800-53, zero-trust"],
      ["VEHICLE", "GSA MAS or state master agreement"],
    ],
  },
  app: {
    title: "Citizen-facing mobile app",
    steps: [
      ["APPROACH", "Research-led design, cross-platform build, phased release"],
      ["TEAM", "Product designer, 2 mobile engineers, QA, accessibility lead"],
      ["TIMELINE", "Design 5 wks → build 14 wks → pilot"],
      ["COMPLIANCE", "Section 508, privacy-by-design, pen-tested"],
      ["VEHICLE", "Direct award or GSA MAS"],
    ],
  },
};
const sampleQueries = [
  "Modernize our claims portal",
  "Migrate to cloud securely",
  "A citizen mobile app",
];
export default function Page() {
  const [query, setQuery] = useState("");
  const [plan, setPlan] = useState(null);
  function run(value = query) {
    if (typeof value !== "string") value = query;
    if (!value.trim()) return;
    setQuery(value);
    setPlan(
      /app|mobile|citizen/i.test(value)
        ? plans.app
        : /cloud|cyber|secur|migrat/i.test(value)
          ? plans.sec
          : plans.mod,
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
  const steps = (plan?.steps || []).map(([k, v]) => ({
    k,
    v,
  }));
  const reset = () => {
    setQuery("");
    setPlan(null);
  };
  return (
    <>
      <div className="ui-block-7">
        <section id={"ai"} className="ui-section-3">
          <div className="ui-container-2">
            <div className="ui-decoration-7"></div>
            <div className="ui-decoration-8">
              <span className="ui-detail-2"></span>
              <span className="ui-detail-3"></span>
              <span className="ui-detail-4"></span>
              <span className="ui-detail-5"></span>
            </div>
            <div className="ui-grid-adaptive-48">
              <div>
                <div className="ui-eyebrow-teal">{"02 — QUICK SCOPE ✦"}</div>
                <h2 className="ui-section-title-10">
                  {"Describe the mission. Get a draft scope in seconds."}
                </h2>
                <p className="ui-body-copy-muted-18-3">
                  {
                    "Our template-based planner turns a plain-English need into an approach, team, timeline and compliance checklist. A solutions architect then reviews it with you."
                  }
                </p>
              </div>
              <div className="ui-card-white-3">
                <div className="ui-row-center-8">
                  <input
                    value={query}
                    onChange={onInput}
                    onKeyDown={onKey}
                    placeholder={"e.g. Move our licensing system to the cloud"}
                    className="ui-input"
                  />
                  <button
                    onClick={run}
                    className="ui-button-primary-interactive"
                    type="button"
                  >
                    {"Generate ✦"}
                  </button>
                </div>
                <div className="ui-row-wrap-8-2">
                  {samples.map((s, index) => (
                    <React.Fragment key={index}>
                      <button
                        onClick={s.pick}
                        className="ui-button-light-interactive-2"
                        type="button"
                      >
                        {s.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <div className="ui-card-soft">
                  {isIdle && (
                    <>
                      <div className="ui-grid-16-3">
                        <span>{"APPROACH"}</span>
                        <span className="ui-detail-6"></span>
                        <span>{"TEAM"}</span>
                        <span className="ui-decoration-70"></span>
                        <span>{"TIMELINE"}</span>
                        <span className="ui-decoration-50"></span>
                        <span>{"COMPLIANCE"}</span>
                        <span className="ui-decoration-80"></span>
                        <span>{"VEHICLE"}</span>
                        <span className="ui-decoration-40"></span>
                      </div>
                    </>
                  )}

                  {isDone && (
                    <>
                      <div className="ui-eyebrow-coral-2">{"DRAFT SCOPE"}</div>
                      <div className="ui-body-copy-3">{planTitle}</div>
                      {steps.map((st, index) => (
                        <React.Fragment key={index}>
                          <div className="ui-grid-16-4">
                            <span className="ui-eyebrow-muted-6">{st.k}</span>
                            <span>{st.v}</span>
                          </div>
                        </React.Fragment>
                      ))}
                      <>
                        <div className="ui-row-wrap-10">
                          <Link
                            href={"/it-solutions/contact"}
                            className="ui-button-primary-interactive-2"
                          >
                            {"Send to an architect →"}
                          </Link>
                          <button
                            onClick={reset}
                            className="ui-button-light-3"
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
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
