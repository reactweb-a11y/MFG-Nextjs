"use client";

import React from "react";
const phases = [
  {
    n: "01",
    c: "blue",
    time: "WEEK 1–4",
    title: "Discover",
    body: "Requirements, risks and a delivery plan with clear milestones.",
  },
  {
    n: "02",
    c: "teal",
    time: "SPRINTS",
    title: "Build",
    body: "Two-week sprints with demos and transparent reporting.",
  },
  {
    n: "03",
    c: "yellow",
    time: "PRE-LAUNCH",
    title: "Secure & Test",
    body: "Security, accessibility and performance testing.",
  },
  {
    n: "04",
    c: "coral",
    time: "ONGOING",
    title: "Operate",
    body: "Managed services, monitoring and continuous improvement.",
  },
];
export default function Page() {
  return (
    <>
      <section id={"process"} className="ui-container-56">
        <div className="ui-eyebrow-blue">{"05 — HOW WE DELIVER"}</div>
        <h2 className="ui-section-title-13">
          {"A delivery model built for oversight."}
        </h2>
        <div className="ui-grid-adaptive-18">
          {phases.map((p, index) => (
            <React.Fragment key={index}>
              <div className="ui-stack-12-4">
                <div className="ui-row-between">
                  <span className="ui-decoration-dark-44" data-tone={p.c}>
                    {p.n}
                  </span>
                  <span className="ui-eyebrow-muted-8">{p.time}</span>
                </div>
                <div className="ui-body-copy-2">{p.title}</div>
                <div className="ui-body-copy-muted-15-5-4">{p.body}</div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>
    </>
  );
}
