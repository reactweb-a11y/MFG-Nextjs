"use client";
import React from "react";
import Link from "next/link";

const pillars = [
  {
    n: "01",
    name: "Creative Solutions",
    color: "#FF5A4D",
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
    color: "#0D5BD7",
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
    color: "#00BFA6",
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
      <section
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          padding: "clamp(56px,9vw,96px) clamp(18px,4vw,32px) 40px",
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
          {"SERVICES"}
        </div>
        <h1
          style={{
            font: "700 clamp(44px,5.4vw,76px)/1.02 'Outfit'",
            letterSpacing: "-.03em",
            margin: "20px 0 0",
            maxWidth: "980px",
            textWrap: "balance",
          }}
        >
          {"Sixteen services. "}
          <span style={{ color: "#FF5A4D" }}>{"Three"}</span>
          {" outcomes: clarity, attention, growth."}
        </h1>
      </section>
      <section
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          padding: "40px clamp(18px,4vw,32px) clamp(56px,9vw,120px)",
          width: "100%",
          display: "grid",
          gap: "24px",
        }}
      >
        {pillars.map((p, index) => (
          <React.Fragment key={index}>
            <div
              style={{
                background: "#fff",
                border: "1px solid #E1DDD3",
                borderRadius: "16px",
                padding: "clamp(22px,4vw,40px)",
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(min(100%,360px),1fr))",
                gap: "40px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "18px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: "14px",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      width: "14px",
                      height: "14px",
                      borderRadius: "50%",
                      background: p.color,
                    }}
                  ></span>
                  <span
                    style={{
                      font: "500 12px 'IBM Plex Mono'",
                      color: "#5B6675",
                      letterSpacing: ".06em",
                    }}
                  >
                    {p.n}
                    {" — "}
                    {p.outcome}
                  </span>
                </div>
                <div
                  style={{
                    font: "500 40px/1.05 'Outfit'",
                    letterSpacing: "-.025em",
                  }}
                >
                  {p.name}
                </div>
                <div
                  style={{
                    fontSize: "17px",
                    lineHeight: "1.6",
                    color: "#4A5565",
                    maxWidth: "440px",
                  }}
                >
                  {p.line}
                </div>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fill,minmax(min(100%,220px),1fr))",
                  gap: "1px",
                  background: "#ECE8DF",
                  border: "1px solid #ECE8DF",
                  borderRadius: "10px",
                  overflow: "hidden",
                }}
              >
                {p.items.map((it) => (
                  <Link
                    key={it.go}
                    href={it.go}
                    style={{
                      background: "#FBFAF7",
                      padding: "20px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                      color: "#0A1626",
                      textDecoration: "none",
                      transition: "background .25s ease",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#EEF3FF";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "#FBFAF7";
                    }}
                  >
                    <div
                      style={{
                        font: "500 16px/1.3 'Outfit'",
                      }}
                    >
                      {it.t}
                    </div>

                    <div
                      style={{
                        fontSize: "14px",
                        lineHeight: "1.5",
                        color: "#5B6675",
                      }}
                    >
                      {it.d}
                    </div>

                    <div
                      style={{
                        marginTop: "auto",
                        paddingTop: "12px",
                        fontSize: "13px",
                        fontWeight: "600",
                        color: "#0D5BD7",
                      }}
                    >
                      Learn more →
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </React.Fragment>
        ))}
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
