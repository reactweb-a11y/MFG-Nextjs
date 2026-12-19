"use client";
import React, { useState } from "react";
import Link from "next/link";
import WorkSection from "../../components/creative/WorkSection";

const pillars = [
  {
    n: "01",
    short: "Creative",
    name: "Creative Solutions",
    color: "#FF5A4D",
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
    color: "#0D5BD7",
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
    color: "#00BFA6",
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
  const planSteps = (plan?.steps || []).map(([k, v]) => ({ k, v }));
  const reset = () => {
    setQuery("");
    setPlan(null);
  };

  return (
    <>
      <section
        style={{
          background: "#0A1626",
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
              "linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse at 75% 40%,#000 15%,transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 75% 40%,#000 15%,transparent 70%)",
          }}
        ></div>
        <img
          src={"/assets/mf-icon.png"}
          alt={""}
          style={{
            position: "absolute",
            right: "-120px",
            bottom: "-140px",
            width: "620px",
            opacity: ".07",
            pointerEvents: "none",
          }}
          onError={(e) => {
            e.currentTarget.style.visibility = "hidden";
          }}
        />
        <div
          style={{
            position: "relative",
            maxWidth: "1320px",
            margin: "0 auto",
            padding:
              "clamp(56px,9vw,88px) clamp(18px,4vw,32px) clamp(56px,9vw,96px)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,480px),1fr))",
            gap: "64px",
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                gap: "10px",
                alignItems: "center",
                padding: "7px 12px",
                border: "1px solid rgba(255,255,255,.16)",
                borderRadius: "999px",
                font: "500 12px/1 'IBM Plex Mono'",
                letterSpacing: ".06em",
                color: "rgba(255,255,255,.8)",
              }}
            >
              <span style={{ color: "#FFC400" }}>{"●"}</span>
              {"CREATIVE · BRANDING · PERFORMANCE"}
            </div>
            <h1
              style={{
                font: "700 clamp(44px,5.6vw,80px)/1.02 'Outfit'",
                letterSpacing: "-.03em",
                margin: "28px 0 0",
                textWrap: "balance",
              }}
            >
              {"Brands built to be "}
              <span style={{ color: "#FF5A4D" }}>{"remembered"}</span>
              {" — and measured."}
            </h1>
            <p
              style={{
                fontSize: "19px",
                lineHeight: "1.6",
                color: "rgba(255,255,255,.72)",
                maxWidth: "560px",
                margin: "28px 0 0",
                textWrap: "pretty",
              }}
            >
              {
                "For 16 years, Mindframe Global has paired strategy, design and performance media to grow brands across healthcare, finance, consumer and the public sector."
              }
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                marginTop: "40px",
              }}
            >
              <Link
                href="/creative/contact"
                style={{
                  padding: "17px 24px",
                  background: "#FFC400",
                  color: "#0B1220",
                  borderRadius: "6px",
                  fontWeight: "600",
                  fontSize: "16px",
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                  boxShadow: "0 8px 24px rgba(255,196,0,.35)",
                }}
                onMouseEnter={(e) =>
                  Object.assign(e.currentTarget.style, {
                    background: "#F0B400",
                    color: "#0B1220",
                  })
                }
                onMouseLeave={(e) => {
                  const base = {
                    padding: "17px 24px",
                    background: "#FFC400",
                    color: "#0B1220",
                    borderRadius: "6px",
                    fontWeight: "600",
                    fontSize: "16px",
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    boxShadow: "0 8px 24px rgba(255,196,0,.35)",
                  };
                  Object.keys({
                    background: "#F0B400",
                    color: "#0B1220",
                  }).forEach((k) => {
                    e.currentTarget.style[k] = base[k] ?? "";
                  });
                }}
              >
                {"Book a free 30-min audit "}
                <span>{"→"}</span>
              </Link>
              <Link
                href="/creative/work"
                style={{
                  padding: "17px 22px",
                  background: "rgba(255,255,255,.06)",
                  border: "1px solid rgba(255,255,255,.18)",
                  color: "#fff",
                  borderRadius: "6px",
                  fontWeight: "500",
                  fontSize: "16px",
                }}
                onMouseEnter={(e) =>
                  Object.assign(e.currentTarget.style, {
                    background: "rgba(255,255,255,.12)",
                    color: "#fff",
                  })
                }
                onMouseLeave={(e) => {
                  const base = {
                    padding: "17px 22px",
                    background: "rgba(255,255,255,.06)",
                    border: "1px solid rgba(255,255,255,.18)",
                    color: "#fff",
                    borderRadius: "6px",
                    fontWeight: "500",
                    fontSize: "16px",
                  };
                  Object.keys({
                    background: "rgba(255,255,255,.12)",
                    color: "#fff",
                  }).forEach((k) => {
                    e.currentTarget.style[k] = base[k] ?? "";
                  });
                }}
              >
                {"See case studies"}
              </Link>
            </div>
          </div>
          <>
            <div
              className={"dk"}
              style={{
                background: "linear-gradient(180deg,#132944,#0E1F35)",
                border: "1px solid rgba(255,255,255,.12)",
                borderRadius: "14px",
                boxShadow:
                  "0 40px 80px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.08)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "14px 18px",
                  borderBottom: "1px solid rgba(255,255,255,.08)",
                  font: "500 12px/1 'IBM Plex Mono'",
                  color: "rgba(255,255,255,.6)",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: "#00BFA6",
                      boxShadow: "0 0 10px #00BFA6",
                    }}
                  ></span>
                  {"MINDFRAME BRIEF · QUICK PLANNER"}
                </span>
                <span>{"BETA"}</span>
              </div>
              <div style={{ padding: "22px 22px 8px" }}>
                <div
                  style={{
                    fontSize: "15px",
                    color: "rgba(255,255,255,.85)",
                    marginBottom: "14px",
                  }}
                >
                  {
                    "Tell us your goal. Get a recommended service mix in seconds."
                  }
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    background: "#0A1626",
                    border: "1px solid rgba(255,255,255,.14)",
                    borderRadius: "10px",
                    padding: "6px 6px 6px 16px",
                    alignItems: "center",
                  }}
                >
                  <input
                    value={query}
                    onChange={onInput}
                    onKeyDown={onKey}
                    placeholder={
                      "e.g. Rebrand our dental group before a new location launch"
                    }
                    style={{
                      flex: "1",
                      minWidth: "0",
                      background: "transparent",
                      border: "0",
                      outline: "0",
                      color: "#fff",
                      font: "400 15px 'Outfit'",
                      padding: "10px 0",
                    }}
                  />
                  <button
                    onClick={run}
                    style={{
                      border: "0",
                      background: "#FFC400",
                      color: "#0B1220",
                      font: "600 14px 'Outfit'",
                      padding: "12px 16px",
                      borderRadius: "7px",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) =>
                      Object.assign(e.currentTarget.style, {
                        background: "#F0B400",
                      })
                    }
                    onMouseLeave={(e) => {
                      const base = {
                        border: "0",
                        background: "#FFC400",
                        color: "#0B1220",
                        font: "600 14px 'Outfit'",
                        padding: "12px 16px",
                        borderRadius: "7px",
                        cursor: "pointer",
                      };
                      Object.keys({ background: "#F0B400" }).forEach((k) => {
                        e.currentTarget.style[k] = base[k] ?? "";
                      });
                    }}
                    type="button"
                  >
                    {"Plan it ↵"}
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
                          border: "1px solid rgba(255,255,255,.14)",
                          background: "rgba(255,255,255,.04)",
                          color: "rgba(255,255,255,.75)",
                          font: "400 12.5px 'Outfit'",
                          padding: "7px 11px",
                          borderRadius: "999px",
                          cursor: "pointer",
                        }}
                        onMouseEnter={(e) =>
                          Object.assign(e.currentTarget.style, {
                            borderColor: "#00BFA6",
                            color: "#fff",
                          })
                        }
                        onMouseLeave={(e) => {
                          const base = {
                            border: "1px solid rgba(255,255,255,.14)",
                            background: "rgba(255,255,255,.04)",
                            color: "rgba(255,255,255,.75)",
                            font: "400 12.5px 'Outfit'",
                            padding: "7px 11px",
                            borderRadius: "999px",
                            cursor: "pointer",
                          };
                          Object.keys({
                            borderColor: "#00BFA6",
                            color: "#fff",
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
              </div>
              <div
                style={{
                  margin: "16px 22px 22px",
                  minHeight: "256px",
                  borderRadius: "10px",
                  background: "rgba(5,13,24,.55)",
                  border: "1px solid rgba(255,255,255,.06)",
                  padding: "18px",
                }}
              >
                {isIdle && (
                  <>
                    <div
                      style={{
                        display: "grid",
                        gap: "14px",
                        font: "400 13px/1.5 'IBM Plex Mono'",
                        color: "rgba(255,255,255,.45)",
                      }}
                    >
                      <div>{"// Your plan will appear here"}</div>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "110px 1fr",
                          gap: "12px 16px",
                        }}
                      >
                        <span>{"Lead with"}</span>
                        <span
                          style={{
                            height: "10px",
                            marginTop: "5px",
                            borderRadius: "3px",
                            background: "rgba(255,255,255,.08)",
                          }}
                        ></span>
                        <span>{"Then"}</span>
                        <span
                          style={{
                            height: "10px",
                            marginTop: "5px",
                            width: "70%",
                            borderRadius: "3px",
                            background: "rgba(255,255,255,.08)",
                          }}
                        ></span>
                        <span>{"Sustain with"}</span>
                        <span
                          style={{
                            height: "10px",
                            marginTop: "5px",
                            width: "55%",
                            borderRadius: "3px",
                            background: "rgba(255,255,255,.08)",
                          }}
                        ></span>
                        <span>{"First 30 days"}</span>
                        <span
                          style={{
                            height: "10px",
                            marginTop: "5px",
                            width: "80%",
                            borderRadius: "3px",
                            background: "rgba(255,255,255,.08)",
                          }}
                        ></span>
                      </div>
                    </div>
                  </>
                )}

                {isDone && (
                  <>
                    <div
                      style={{
                        font: "500 12px 'IBM Plex Mono'",
                        color: "#FFC400",
                        letterSpacing: ".06em",
                        marginBottom: "6px",
                      }}
                    >
                      {"RECOMMENDED MIX"}
                    </div>
                    <div
                      style={{
                        font: "500 18px/1.3 'Outfit'",
                        color: "#fff",
                        marginBottom: "12px",
                      }}
                    >
                      {planTitle}
                    </div>
                    {planSteps.map((st, index) => (
                      <React.Fragment key={index}>
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "110px 1fr",
                            gap: "16px",
                            padding: "9px 0",
                            borderTop: "1px solid rgba(255,255,255,.07)",
                            fontSize: "13.5px",
                            lineHeight: "1.45",
                            animation: "mfin .35s ease both",
                          }}
                        >
                          <span
                            style={{
                              font: "500 11.5px/1.6 'IBM Plex Mono'",
                              color: "rgba(255,255,255,.5)",
                              textTransform: "uppercase",
                              letterSpacing: ".04em",
                            }}
                          >
                            {st.k}
                          </span>
                          <span style={{ color: "rgba(255,255,255,.9)" }}>
                            {st.v}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                    <>
                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                          marginTop: "14px",
                          flexWrap: "wrap",
                        }}
                      >
                        <Link
                          href="/creative/contact"
                          style={{
                            padding: "10px 14px",
                            background: "#fff",
                            color: "#0A1626",
                            borderRadius: "6px",
                            fontSize: "13.5px",
                            fontWeight: "600",
                          }}
                          onMouseEnter={(e) =>
                            Object.assign(e.currentTarget.style, {
                              background: "#DDE7FF",
                              color: "#0A1626",
                            })
                          }
                          onMouseLeave={(e) => {
                            const base = {
                              padding: "10px 14px",
                              background: "#fff",
                              color: "#0A1626",
                              borderRadius: "6px",
                              fontSize: "13.5px",
                              fontWeight: "600",
                            };
                            Object.keys({
                              background: "#DDE7FF",
                              color: "#0A1626",
                            }).forEach((k) => {
                              e.currentTarget.style[k] = base[k] ?? "";
                            });
                          }}
                        >
                          {"Send plan to a strategist →"}
                        </Link>
                        <button
                          onClick={reset}
                          style={{
                            padding: "10px 14px",
                            background: "transparent",
                            border: "1px solid rgba(255,255,255,.2)",
                            color: "#fff",
                            borderRadius: "6px",
                            font: "500 13.5px 'Outfit'",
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
          </>
        </div>
      </section>
      <section
        style={{ background: "#fff", borderBottom: "1px solid #E4E1D9" }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))",
          }}
        >
          {stats.map((m, index) => (
            <React.Fragment key={index}>
              <div
                style={{
                  padding: "36px clamp(18px,4vw,32px)",
                  borderRight: "1px solid #E4E1D9",
                }}
              >
                <div
                  style={{
                    font: "700 56px/1 'Outfit'",
                    letterSpacing: "-.01em",
                  }}
                >
                  {m.v}
                </div>
                <div
                  style={{
                    font: "500 12px 'IBM Plex Mono'",
                    letterSpacing: ".06em",
                    color: "#5B6675",
                    marginTop: "10px",
                  }}
                >
                  {m.k}
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>
      <section
        style={{ background: "#fff", borderBottom: "1px solid #E4E1D9" }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            padding: "72px clamp(18px,4vw,32px)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))",
            gap: "48px",
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                font: "500 12px 'IBM Plex Mono'",
                letterSpacing: ".08em",
                color: "#0D5BD7",
              }}
            >
              {"THE IDEA BEHIND THE MARK"}
            </div>
            <h2
              style={{
                font: "700 clamp(30px,3vw,44px)/1.1 'Outfit'",
                letterSpacing: "-.03em",
                margin: "16px 0 16px",
              }}
            >
              {"From consumer mind to "}
              <span style={{ color: "#FF5A4D" }}>{"growth."}</span>
            </h2>
            <p
              style={{
                fontSize: "17px",
                lineHeight: "1.6",
                color: "#4A5565",
                margin: "0",
                maxWidth: "480px",
              }}
            >
              {
                "Layered, open frames that capture consumer signals, decode intent, and turn insight into action. That is the job, and the logo shows it."
              }
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(min(100%,150px),1fr))",
              gap: "16px",
            }}
          >
            <div style={{ display: "grid", gap: "12px" }}>
              <div style={{ font: "700 15px 'Outfit'", color: "#0D5BD7" }}>
                {"01"}
              </div>
              <div style={{ display: "flex", gap: "6px", height: "64px" }}>
                <span
                  style={{
                    flex: "1",
                    borderRadius: "8px",
                    background: "#0D5BD7",
                  }}
                ></span>
                <span
                  style={{
                    flex: "1",
                    borderRadius: "8px",
                    background: "#FF5A4D",
                    opacity: ".85",
                  }}
                ></span>
                <span
                  style={{
                    flex: "1",
                    borderRadius: "8px",
                    background: "#FFC400",
                    opacity: ".85",
                  }}
                ></span>
                <span
                  style={{
                    flex: "1",
                    borderRadius: "8px",
                    background: "#00BFA6",
                    opacity: ".85",
                  }}
                ></span>
              </div>
              <div style={{ font: "600 16px 'Outfit'" }}>
                {"Many consumer signals"}
              </div>
            </div>
            <div style={{ display: "grid", gap: "12px" }}>
              <div style={{ font: "700 15px 'Outfit'", color: "#FF5A4D" }}>
                {"02"}
              </div>
              <div
                style={{
                  height: "64px",
                  borderRadius: "8px",
                  background:
                    "linear-gradient(90deg,#0D5BD7,#FF5A4D 40%,#FFC400 70%,#00BFA6)",
                }}
              ></div>
              <div style={{ font: "600 16px 'Outfit'" }}>
                {"Clarity & understanding"}
              </div>
            </div>
            <div style={{ display: "grid", gap: "12px" }}>
              <div style={{ font: "700 15px 'Outfit'", color: "#00BFA6" }}>
                {"03"}
              </div>
              <div
                style={{
                  height: "64px",
                  borderRadius: "8px",
                  background: "#F4F2ED",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <img
                  src={"/assets/mf-icon.png"}
                  alt={""}
                  style={{ height: "48px" }}
                  onError={(e) => {
                    e.currentTarget.style.visibility = "hidden";
                  }}
                />
              </div>
              <div style={{ font: "600 16px 'Outfit'" }}>
                {"A strategic frame for growth"}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{ background: "#fff", borderBottom: "1px solid #E4E1D9" }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            padding: "26px clamp(18px,4vw,32px)",
            display: "flex",
            flexWrap: "wrap",
            gap: "18px 44px",
            alignItems: "center",
          }}
        >
          <span
            style={{
              font: "500 12px 'IBM Plex Mono'",
              letterSpacing: ".08em",
              color: "#5B6675",
            }}
          >
            {"350+ CLIENTS INCLUDING"}
          </span>
          {clients.map((c, index) => (
            <React.Fragment key={index}>
              <span
                style={{
                  color: "#7A828E",
                  font: "600 15px 'Outfit'",
                  letterSpacing: ".02em",
                }}
              >
                {c}
              </span>
            </React.Fragment>
          ))}
        </div>
      </section>
      <section
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          padding:
            "clamp(56px,9vw,120px) clamp(18px,4vw,32px) clamp(56px,9vw,100px)",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))",
            gap: "32px 80px",
            alignItems: "end",
            marginBottom: "56px",
          }}
        >
          <div>
            <div
              style={{
                font: "500 12px 'IBM Plex Mono'",
                letterSpacing: ".08em",
                color: "#0D5BD7",
              }}
            >
              {"01 — WHAT WE DO"}
            </div>
            <h2
              style={{
                font: "700 clamp(34px,3.8vw,54px)/1.05 'Outfit'",
                letterSpacing: "-.03em",
                margin: "18px 0 0",
                textWrap: "balance",
              }}
            >
              {"Three disciplines. "}
              <span style={{ color: "#FF5A4D" }}>{"One"}</span>
              {" accountable team."}
            </h2>
          </div>
          <p
            style={{
              fontSize: "17px",
              lineHeight: "1.65",
              color: "#4A5565",
              margin: "0",
              maxWidth: "520px",
              textWrap: "pretty",
            }}
          >
            {
              "Strategy shapes the brand, creative makes it felt, performance makes it pay back. We run all three under one roof, so nothing gets lost in a hand-off."
            }
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))",
            gap: "24px",
          }}
        >
          {pillars.map((p, index) => (
            <React.Fragment key={index}>
              <Link
                href="/creative/services"
                style={{
                  background: "#fff",
                  border: "1px solid #E1DDD3",
                  borderRadius: "14px",
                  padding: "clamp(18px,4vw,32px)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                  color: "#0A1626",
                  transition: "transform .2s,box-shadow .2s",
                }}
                onMouseEnter={(e) =>
                  Object.assign(e.currentTarget.style, {
                    transform: "translateY(-4px)",
                    boxShadow: "0 24px 48px rgba(10,22,38,.10)",
                    color: "#0A1626",
                  })
                }
                onMouseLeave={(e) => {
                  const base = {
                    background: "#fff",
                    border: "1px solid #E1DDD3",
                    borderRadius: "14px",
                    padding: "clamp(18px,4vw,32px)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px",
                    color: "#0A1626",
                    transition: "transform .2s,box-shadow .2s",
                  };
                  Object.keys({
                    transform: "translateY(-4px)",
                    boxShadow: "0 24px 48px rgba(10,22,38,.10)",
                    color: "#0A1626",
                  }).forEach((k) => {
                    e.currentTarget.style[k] = base[k] ?? "";
                  });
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
                      font: "500 12px 'IBM Plex Mono'",
                      color: "#5B6675",
                    }}
                  >
                    {p.n}
                  </span>
                  <span
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      background: p.color,
                    }}
                  ></span>
                </div>
                <div
                  style={{
                    font: "500 30px/1.1 'Outfit'",
                    letterSpacing: "-.02em",
                  }}
                >
                  {p.name}
                </div>
                <div
                  style={{
                    fontSize: "15.5px",
                    lineHeight: "1.6",
                    color: "#4A5565",
                  }}
                >
                  {p.line}
                </div>
                <div
                  style={{ display: "grid", borderTop: "1px solid #ECE8DF" }}
                >
                  {p.items.map((it, index) => (
                    <React.Fragment key={index}>
                      <div
                        style={{
                          padding: "11px 0",
                          borderBottom: "1px solid #ECE8DF",
                          fontSize: "15px",
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        <span>{it.t}</span>
                        <span style={{ color: "#B0B6BF" }}>{"→"}</span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                <span
                  style={{
                    fontWeight: "600",
                    fontSize: "15px",
                    color: "#0D5BD7",
                  }}
                >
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
      <section
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          padding: "clamp(56px,9vw,120px) clamp(18px,4vw,32px)",
          width: "100%",
        }}
      >
        <div
          style={{
            font: "500 12px 'IBM Plex Mono'",
            letterSpacing: ".08em",
            color: "#0D5BD7",
          }}
        >
          {"03 — HOW WE WORK"}
        </div>
        <h2
          style={{
            font: "700 clamp(32px,3.4vw,48px)/1.08 'Outfit'",
            letterSpacing: "-.03em",
            margin: "18px 0 48px",
            maxWidth: "760px",
            textWrap: "balance",
          }}
        >
          {"A process you can put in a board deck."}
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))",
            borderTop: "2px solid #0A1626",
          }}
        >
          {phases.map((p, index) => (
            <React.Fragment key={index}>
              <div
                style={{
                  padding: "28px 28px 0 0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <span
                    style={{
                      width: "34px",
                      height: "34px",
                      borderRadius: "50%",
                      background: "#0A1626",
                      color: "#fff",
                      display: "grid",
                      placeItems: "center",
                      font: "500 13px 'IBM Plex Mono'",
                    }}
                  >
                    {p.n}
                  </span>
                  <span
                    style={{
                      font: "500 12px 'IBM Plex Mono'",
                      color: "#5B6675",
                      letterSpacing: ".04em",
                    }}
                  >
                    {p.time}
                  </span>
                </div>
                <div style={{ font: "500 20px/1.3 'Outfit'" }}>{p.title}</div>
                <div
                  style={{
                    fontSize: "15px",
                    lineHeight: "1.6",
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
      <section
        style={{
          background: "#fff",
          borderTop: "1px solid #E4E1D9",
          borderBottom: "1px solid #E4E1D9",
        }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            padding: "clamp(56px,9vw,100px) clamp(18px,4vw,32px)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))",
            gap: "48px 80px",
          }}
        >
          <div>
            <div
              style={{
                font: "500 12px 'IBM Plex Mono'",
                letterSpacing: ".08em",
                color: "#0D5BD7",
              }}
            >
              {"04 — INDUSTRIES"}
            </div>
            <h2
              style={{
                font: "700 clamp(32px,3.4vw,48px)/1.08 'Outfit'",
                letterSpacing: "-.03em",
                margin: "18px 0 20px",
                textWrap: "balance",
              }}
            >
              {"Fluent in regulated and fast-moving markets."}
            </h2>
            <Link
              href="/creative/industries"
              style={{
                fontWeight: "600",
                fontSize: "15px",
                borderBottom: "1.5px solid #0D5BD7",
                paddingBottom: "3px",
              }}
            >
              {"View industries →"}
            </Link>
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              alignContent: "flex-start",
            }}
          >
            {industries.map((i, index) => (
              <React.Fragment key={index}>
                <Link
                  href={i.l}
                  style={{
                    padding: "14px 20px",
                    border: "1px solid #D2CEC4",
                    borderRadius: "999px",
                    font: "500 16px 'Outfit'",
                    color: "#0A1626",
                    background: "#F4F2ED",
                  }}
                  onMouseEnter={(e) =>
                    Object.assign(e.currentTarget.style, {
                      background: "#0A1626",
                      color: "#fff",
                      borderColor: "#0A1626",
                    })
                  }
                  onMouseLeave={(e) => {
                    const base = {
                      padding: "14px 20px",
                      border: "1px solid #D2CEC4",
                      borderRadius: "999px",
                      font: "500 16px 'Outfit'",
                      color: "#0A1626",
                      background: "#F4F2ED",
                    };
                    Object.keys({
                      background: "#0A1626",
                      color: "#fff",
                      borderColor: "#0A1626",
                    }).forEach((k) => {
                      e.currentTarget.style[k] = base[k] ?? "";
                    });
                  }}
                >
                  {i.t}
                </Link>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{ padding: "0 clamp(18px,4vw,32px) clamp(56px,9vw,100px)" }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            background: "#FF5A4D",
            color: "#fff",
            borderRadius: "18px",
            padding: "clamp(36px,6vw,72px) clamp(22px,5vw,56px)",
            display: "flex",
            flexWrap: "wrap",
            gap: "32px",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              right: "-80px",
              top: "-80px",
              width: "360px",
              height: "360px",
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,.25)",
            }}
          ></div>
          <div
            style={{
              position: "absolute",
              right: "30px",
              bottom: "-60px",
              width: "160px",
              height: "160px",
              borderRadius: "50%",
              background: "#FFC400",
            }}
          ></div>
          <div
            style={{
              position: "absolute",
              right: "150px",
              bottom: "-90px",
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              background: "#0D5BD7",
            }}
          ></div>
          <div
            style={{
              position: "absolute",
              right: "250px",
              top: "-50px",
              width: "90px",
              height: "90px",
              borderRadius: "50%",
              background: "#00BFA6",
            }}
          ></div>
          <h2
            style={{
              position: "relative",
              font: "700 clamp(34px,3.8vw,56px)/1.04 'Outfit'",
              letterSpacing: "-.03em",
              margin: "0",
              maxWidth: "720px",
              textWrap: "balance",
            }}
          >
            {"Your brand has a next chapter. Let's write it."}
          </h2>
          <Link
            href="/creative/contact"
            style={{
              position: "relative",
              padding: "18px 26px",
              background: "#fff",
              color: "#0A1626",
              borderRadius: "8px",
              fontWeight: "600",
              fontSize: "16px",
            }}
            onMouseEnter={(e) =>
              Object.assign(e.currentTarget.style, {
                background: "#0A1626",
                color: "#fff",
              })
            }
            onMouseLeave={(e) => {
              const base = {
                position: "relative",
                padding: "18px 26px",
                background: "#fff",
                color: "#0A1626",
                borderRadius: "8px",
                fontWeight: "600",
                fontSize: "16px",
              };
              Object.keys({ background: "#0A1626", color: "#fff" }).forEach(
                (k) => {
                  e.currentTarget.style[k] = base[k] ?? "";
                },
              );
            }}
          >
            {"Book a free growth audit →"}
          </Link>
        </div>
      </section>
    </>
  );
}
