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
  const steps = (plan?.steps || []).map(([k, v]) => ({ k, v }));
  const reset = () => {
    setQuery("");
    setPlan(null);
  };

  return (
    <>
      <div
        style={{
          paddingTop: "clamp(32px,6vw,72px)",
          paddingBottom: "clamp(32px,6vw,72px)",
        }}
      >
        <section id={"ai"} style={{ padding: "0 clamp(18px,4vw,32px)" }}>
          <div
            style={{
              maxWidth: "1320px",
              margin: "0 auto",
              background: "#0B1220",
              borderRadius: "18px",
              color: "#fff",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: "0",
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px)",
                backgroundSize: "44px 44px",
              }}
            ></div>
            <div
              style={{
                position: "absolute",
                left: "0",
                right: "0",
                bottom: "0",
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                height: "5px",
              }}
            >
              <span style={{ background: "#0D5BD7" }}></span>
              <span style={{ background: "#FF5A4D" }}></span>
              <span style={{ background: "#FFC400" }}></span>
              <span style={{ background: "#00BFA6" }}></span>
            </div>
            <div
              style={{
                position: "relative",
                padding:
                  "clamp(clamp(18px,4vw,32px),6vw,72px) clamp(22px,5vw,56px)",
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(min(100%,440px),1fr))",
                gap: "48px",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    font: "500 12.5px 'IBM Plex Mono'",
                    letterSpacing: ".08em",
                    color: "#00BFA6",
                  }}
                >
                  {"02 — QUICK SCOPE ✦"}
                </div>
                <h2
                  style={{
                    font: "800 clamp(34px,3.8vw,54px)/1.05 'Outfit'",
                    letterSpacing: "-.035em",
                    margin: "14px 0 18px",
                    textWrap: "balance",
                  }}
                >
                  {"Describe the mission. Get a draft scope in seconds."}
                </h2>
                <p
                  style={{
                    fontSize: "18px",
                    lineHeight: "1.6",
                    color: "rgba(255,255,255,.88)",
                    margin: "0",
                    maxWidth: "480px",
                  }}
                >
                  {
                    "Our template-based planner turns a plain-English need into an approach, team, timeline and compliance checklist. A solutions architect then reviews it with you."
                  }
                </p>
              </div>
              <div
                style={{
                  background: "#fff",
                  color: "#0B1220",
                  borderRadius: "14px",
                  padding: "22px",
                  boxShadow: "0 40px 80px rgba(0,0,0,.35)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    background: "#F5F7FC",
                    border: "1.5px solid #E1E7F3",
                    borderRadius: "14px",
                    padding: "6px 6px 6px 16px",
                    alignItems: "center",
                  }}
                >
                  <input
                    value={query}
                    onChange={onInput}
                    onKeyDown={onKey}
                    placeholder={"e.g. Move our licensing system to the cloud"}
                    style={{
                      flex: "1",
                      minWidth: "0",
                      background: "transparent",
                      border: "0",
                      outline: "0",
                      font: "400 16px 'Outfit'",
                      padding: "10px 0",
                      color: "#0B1220",
                    }}
                  />
                  <button
                    onClick={run}
                    style={{
                      border: "0",
                      background: "#0D5BD7",
                      color: "#fff",
                      font: "600 15px 'Outfit'",
                      padding: "13px 18px",
                      borderRadius: "10px",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) =>
                      Object.assign(e.currentTarget.style, {
                        background: "#0A4BB5",
                      })
                    }
                    onMouseLeave={(e) => {
                      const base = {
                        border: "0",
                        background: "#0D5BD7",
                        color: "#fff",
                        font: "600 15px 'Outfit'",
                        padding: "13px 18px",
                        borderRadius: "10px",
                        cursor: "pointer",
                      };
                      Object.keys({ background: "#0A4BB5" }).forEach((k) => {
                        e.currentTarget.style[k] = base[k] ?? "";
                      });
                    }}
                    type="button"
                  >
                    {"Generate ✦"}
                  </button>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginTop: "12px",
                  }}
                >
                  {samples.map((s, index) => (
                    <React.Fragment key={index}>
                      <button
                        onClick={s.pick}
                        style={{
                          border: "1px solid #E1E7F3",
                          background: "#fff",
                          color: "#2A3445",
                          font: "500 13px 'Outfit'",
                          padding: "7px 12px",
                          borderRadius: "999px",
                          cursor: "pointer",
                        }}
                        onMouseEnter={(e) =>
                          Object.assign(e.currentTarget.style, {
                            borderColor: "#0D5BD7",
                            color: "#0D5BD7",
                          })
                        }
                        onMouseLeave={(e) => {
                          const base = {
                            border: "1px solid #E1E7F3",
                            background: "#fff",
                            color: "#2A3445",
                            font: "500 13px 'Outfit'",
                            padding: "7px 12px",
                            borderRadius: "999px",
                            cursor: "pointer",
                          };
                          Object.keys({
                            borderColor: "#0D5BD7",
                            color: "#0D5BD7",
                          }).forEach((k) => {
                            e.currentTarget.style[k] = base[k] ?? "";
                          });
                        }}
                        type="button"
                      >
                        {s.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <div
                  style={{
                    marginTop: "16px",
                    minHeight: "250px",
                    borderRadius: "16px",
                    background: "#F5F7FC",
                    padding: "18px",
                  }}
                >
                  {isIdle && (
                    <>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "110px 1fr",
                          gap: "16px",
                          font: "500 12px 'IBM Plex Mono'",
                          color: "#8A93A0",
                        }}
                      >
                        <span>{"APPROACH"}</span>
                        <span
                          style={{
                            height: "10px",
                            marginTop: "4px",
                            borderRadius: "4px",
                            background: "#E1E7F3",
                          }}
                        ></span>
                        <span>{"TEAM"}</span>
                        <span
                          style={{
                            height: "10px",
                            marginTop: "4px",
                            width: "70%",
                            borderRadius: "4px",
                            background: "#E1E7F3",
                          }}
                        ></span>
                        <span>{"TIMELINE"}</span>
                        <span
                          style={{
                            height: "10px",
                            marginTop: "4px",
                            width: "50%",
                            borderRadius: "4px",
                            background: "#E1E7F3",
                          }}
                        ></span>
                        <span>{"COMPLIANCE"}</span>
                        <span
                          style={{
                            height: "10px",
                            marginTop: "4px",
                            width: "80%",
                            borderRadius: "4px",
                            background: "#E1E7F3",
                          }}
                        ></span>
                        <span>{"VEHICLE"}</span>
                        <span
                          style={{
                            height: "10px",
                            marginTop: "4px",
                            width: "40%",
                            borderRadius: "4px",
                            background: "#E1E7F3",
                          }}
                        ></span>
                      </div>
                    </>
                  )}

                  {isDone && (
                    <>
                      <div
                        style={{
                          font: "500 11.5px 'IBM Plex Mono'",
                          letterSpacing: ".06em",
                          color: "#FF5A4D",
                        }}
                      >
                        {"DRAFT SCOPE"}
                      </div>
                      <div
                        style={{
                          font: "700 20px/1.25 'Outfit'",
                          margin: "6px 0 10px",
                        }}
                      >
                        {planTitle}
                      </div>
                      {steps.map((st, index) => (
                        <React.Fragment key={index}>
                          <div
                            style={{
                              display: "grid",
                              gridTemplateColumns: "110px 1fr",
                              gap: "16px",
                              padding: "9px 0",
                              borderTop: "1px solid #E1E7F3",
                              fontSize: "14.5px",
                              lineHeight: "1.45",
                              animation: "itIn .3s ease both",
                            }}
                          >
                            <span
                              style={{
                                font: "500 11.5px/1.7 'IBM Plex Mono'",
                                color: "#5B6675",
                              }}
                            >
                              {st.k}
                            </span>
                            <span>{st.v}</span>
                          </div>
                        </React.Fragment>
                      ))}
                      <>
                        <div
                          style={{
                            display: "flex",
                            gap: "10px",
                            marginTop: "12px",
                            flexWrap: "wrap",
                          }}
                        >
                          <Link
                            href={"/it-solutions/contact"}
                            style={{
                              padding: "11px 16px",
                              background: "#0D5BD7",
                              color: "#fff",
                              borderRadius: "10px",
                              fontWeight: "600",
                              fontSize: "14px",
                            }}
                            onMouseEnter={(e) =>
                              Object.assign(e.currentTarget.style, {
                                background: "#0A4BB5",
                                color: "#fff",
                              })
                            }
                            onMouseLeave={(e) => {
                              const base = {
                                padding: "11px 16px",
                                background: "#0D5BD7",
                                color: "#fff",
                                borderRadius: "10px",
                                fontWeight: "600",
                                fontSize: "14px",
                              };
                              Object.keys({
                                background: "#0A4BB5",
                                color: "#fff",
                              }).forEach((k) => {
                                e.currentTarget.style[k] = base[k] ?? "";
                              });
                            }}
                          >
                            {"Send to an architect →"}
                          </Link>
                          <button
                            onClick={reset}
                            style={{
                              padding: "11px 16px",
                              background: "#fff",
                              border: "1px solid #D5DDEC",
                              borderRadius: "10px",
                              font: "600 14px 'Outfit'",
                              cursor: "pointer",
                            }}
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
