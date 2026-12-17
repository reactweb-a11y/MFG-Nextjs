"use client";

import React from "react";
import Link from "next/link";
import { getRelatedWork } from "@/components/creative/useCreative";


function CreativeWork({ category }) {
  const projects = getRelatedWork(category).slice(0, 3);
  const goWork = "/creative/work";

  // Do not show random case studies or an empty section when no service matches.
  if (projects.length === 0) return null;
  return (
    <section style={{ background: "#0A1626", color: "#fff" }}>
      <div
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          padding: "clamp(56px,9vw,110px) clamp(18px,4vw,32px)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "end",
            gap: "24px",
            flexWrap: "wrap",
            marginBottom: "44px",
          }}
        >
          <div>
            <div
              style={{
                font: "500 12px 'IBM Plex Mono'",
                letterSpacing: ".08em",
                color: "#00BFA6",
              }}
            >
              {category ? "02 — RELATED WORK" : "02 — SELECTED WORK"}
            </div>
            <h2
              style={{
                font: "700 clamp(32px,3.4vw,48px)/1.08 'Outfit'",
                letterSpacing: "-.03em",
                margin: "18px 0 0",
              }}
            >
              {"Ideas that earned their keep."}
            </h2>
          </div>
          <Link
            href={goWork}
            style={{
              fontWeight: "600",
              fontSize: "15px",
              color: "#fff",
              borderBottom: "1.5px solid #FFC400",
              paddingBottom: "3px",
            }}
            onMouseEnter={(e) =>
              Object.assign(e.currentTarget.style, { color: "#FFC400" })
            }
            onMouseLeave={(e) => {
              const base = {
                fontWeight: "600",
                fontSize: "15px",
                color: "#fff",
                borderBottom: "1.5px solid #FFC400",
                paddingBottom: "3px",
              };
              Object.keys({ color: "#FFC400" }).forEach((k) => {
                e.currentTarget.style[k] = base[k] ?? "";
              });
            }}
          >
            {"All case studies →"}
          </Link>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))",
            gap: "28px",
          }}
        >
          {projects.map((w, index) => (
            <React.Fragment key={index}>
              <Link
                href={goWork}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  color: "#fff",
                }}
                onMouseEnter={(e) =>
                  Object.assign(e.currentTarget.style, { color: "#00BFA6" })
                }
                onMouseLeave={(e) => {
                  const base = {
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                    color: "#fff",
                  };
                  Object.keys({ color: "#00BFA6" }).forEach((k) => {
                    e.currentTarget.style[k] = base[k] ?? "";
                  });
                }}
              >
                <div
                  style={{
                    aspectRatio: "4/3",
                    borderRadius: "10px",
                    background:
                      "repeating-linear-gradient(135deg,#13263F 0 12px,#102138 12px 24px)",
                    border: "1px solid rgba(255,255,255,.08)",
                    display: "flex",
                    alignItems: "flex-end",
                    padding: "16px",
                    font: "500 11.5px 'IBM Plex Mono'",
                    color: "rgba(255,255,255,.4)",
                  }}
                >
                  {"[ "}
                  {w.img}
                  {" ]"}
                </div>
                <div
                  style={{
                    font: "500 12px 'IBM Plex Mono'",
                    letterSpacing: ".06em",
                    color: "rgba(255,255,255,.55)",
                  }}
                >
                  {w.ind}
                </div>
                <div
                  style={{
                    font: "500 22px/1.3 'Outfit'",
                    letterSpacing: "-.015em",
                    marginTop: "-6px",
                  }}
                >
                  {w.title}
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {(w.tags ?? []).map((t, index) => (
                    <React.Fragment key={index}>
                      <span
                        style={{
                          font: "500 12px 'Outfit'",
                          padding: "5px 10px",
                          border: "1px solid rgba(255,255,255,.18)",
                          borderRadius: "999px",
                          color: "rgba(255,255,255,.75)",
                        }}
                      >
                        {t}
                      </span>
                    </React.Fragment>
                  ))}
                </div>
              </Link>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}



const work = [
  {
    ind: "HEALTHCARE",
    title: "Patient portal rebuilt for accessibility and speed",
    tags: ["Web", "508"],
    img: "Portal screens",
    c: "#0D5BD7",
  },
  {
    ind: "FINANCIAL SERVICES",
    title: "CRM consolidation for a multi-branch lender",
    tags: ["CRM", "Data"],
    img: "CRM dashboard",
    c: "#00BFA6",
  },
  {
    ind: "ENTERPRISE",
    title: "Cloud migration with zero downtime",
    tags: ["Cloud", "Security"],
    img: "Architecture diagram",
    c: "#FFC400",
  },

  // Add more projects here
];

function ITWork() {
  const showViewAll = true;
  const visibleWork = work.slice(0, 3);

    

  return (
    <section
      id="work"
      style={{
        background: "#0B1220",
        color: "#fff",
      }}
    >
      <div
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          padding: "clamp(56px,9vw,110px) clamp(18px,4vw,32px)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "end",
            gap: "24px",
            flexWrap: "wrap",
            marginBottom: "40px",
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
              {showViewAll ? "04 — SELECTED WORK" : "OUR WORK"}
            </div>

            <h2
              style={{
                font: "800 clamp(34px,3.8vw,54px)/1.05 'Outfit'",
                letterSpacing: "-.035em",
                margin: "14px 0 0",
              }}
            >
              Shipped, secured, supported.
            </h2>
          </div>

          {showViewAll && (
            <Link
              href="/it-solutions/work"
              style={{
                fontWeight: 600,
                fontSize: "15.5px",
                color: "#FFC400",
                textDecoration: "none",
              }}
            >
              All case studies →
            </Link>
          )}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(min(100%,360px),1fr))",
            gap: "22px",
          }}
        >
          {visibleWork.map((w, index) => (
            <article
              key={index}
              style={{
                background: "#121B2E",
                border: "1px solid rgba(255,255,255,.08)",
                borderRadius: "14px",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                color: "#fff",
                transition: "transform .25s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div
                style={{
                  aspectRatio: "16/10",
                  background: "#16213A",
                  borderBottom: `3px solid ${w.c}`,
                  position: "relative",
                  display: "flex",
                  alignItems: "flex-end",
                  padding: "16px",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: "18px 18px 46px",
                    borderRadius: "12px",
                    background:
                      "repeating-linear-gradient(135deg,#1B2742 0 12px,#18233B 12px 24px)",
                    border: "1px solid rgba(255,255,255,.08)",
                    display: "grid",
                    placeItems: "center",
                    font: "500 12px 'IBM Plex Mono'",
                    color: "rgba(255,255,255,.45)",
                  }}
                >
                  [ {w.img} ]
                </div>

                <span
                  style={{
                    position: "relative",
                    font: "500 11.5px 'IBM Plex Mono'",
                    padding: "5px 9px",
                    borderRadius: "6px",
                    background: "#0B1220",
                    color: "#fff",
                  }}
                >
                  {w.ind}
                </span>
              </div>

              <div
                style={{
                  padding: "22px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <div
                  style={{
                    font: "700 21px/1.3 'Outfit'",
                    letterSpacing: "-.015em",
                  }}
                >
                  {w.title}
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    flexWrap: "wrap",
                  }}
                >
                  {w.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        font: "500 12.5px 'Outfit'",
                        padding: "5px 11px",
                        border: "1px solid rgba(255,255,255,.18)",
                        borderRadius: "999px",
                        color: "rgba(255,255,255,.8)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function SelectedWork({ site = "creative", category }) {
  return site === "it-solutions"
    ? <ITWork />
    : <CreativeWork category={category} />;
}
