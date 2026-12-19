"use client";
import React from "react";
const phases = [
  {
    n: "01",
    c: "#0D5BD7",
    time: "WEEK 1–4",
    title: "Discover",
    body: "Requirements, risks and a delivery plan with clear milestones.",
  },
  {
    n: "02",
    c: "#00BFA6",
    time: "SPRINTS",
    title: "Build",
    body: "Two-week sprints with demos and transparent reporting.",
  },
  {
    n: "03",
    c: "#FFC400",
    time: "PRE-LAUNCH",
    title: "Secure & Test",
    body: "Security, accessibility and performance testing.",
  },
  {
    n: "04",
    c: "#FF5A4D",
    time: "ONGOING",
    title: "Operate",
    body: "Managed services, monitoring and continuous improvement.",
  },
];

export default function Page() {
  return (
    <>
      <section
        id={"process"}
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          padding: "clamp(56px,9vw,110px) clamp(18px,4vw,32px)",
          width: "100%",
        }}
      >
        <div
          style={{
            font: "500 12.5px 'IBM Plex Mono'",
            letterSpacing: ".08em",
            color: "#0D5BD7",
          }}
        >
          {"05 — HOW WE DELIVER"}
        </div>
        <h2
          style={{
            font: "800 clamp(34px,3.8vw,54px)/1.05 'Outfit'",
            letterSpacing: "-.035em",
            margin: "14px 0 44px",
            maxWidth: "760px",
            textWrap: "balance",
          }}
        >
          {"A delivery model built for oversight."}
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,250px),1fr))",
            gap: "18px",
          }}
        >
          {phases.map((p, index) => (
            <React.Fragment key={index}>
              <div
                style={{
                  background: "#fff",
                  border: "1px solid #E1E7F3",
                  borderRadius: "14px",
                  padding: "26px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: "#0B1220",
                      color: "#fff",
                      boxShadow: `inset 0 -4px 0 ${p.c}`,
                      display: "grid",
                      placeItems: "center",
                      font: "700 16px 'IBM Plex Mono'",
                    }}
                  >
                    {p.n}
                  </span>
                  <span
                    style={{
                      font: "500 11.5px 'IBM Plex Mono'",
                      color: "#5B6675",
                    }}
                  >
                    {p.time}
                  </span>
                </div>
                <div style={{ font: "700 21px 'Outfit'" }}>{p.title}</div>
                <div
                  style={{
                    fontSize: "15.5px",
                    lineHeight: "1.55",
                    color: "#4A5565",
                  }}
                >
                  {p.body}
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>
    </>
  );
}
