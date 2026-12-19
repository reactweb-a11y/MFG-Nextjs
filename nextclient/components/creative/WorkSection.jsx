"use client";
import React from "react";
import Link from "next/link";
import { creativeWork } from "../../data/creativeWork";

export default function WorkSection() {
  const goWork = "/creative/work";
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
              {"02 — OUR WORK"}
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
          {creativeWork.slice(0, 3).map((w, index) => (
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
                    background: w.image
                      ? `center / cover no-repeat url("${w.image}")`
                      : "repeating-linear-gradient(135deg,#13263F 0 12px,#102138 12px 24px)",
                    border: "1px solid rgba(255,255,255,.08)",
                    display: "flex",
                    alignItems: "flex-end",
                    padding: "16px",
                    font: "500 11.5px 'IBM Plex Mono'",
                    color: "rgba(255,255,255,.4)",
                  }}
                >
                  {!w.image && w.img}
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
                  {w.tags.map((t, index) => (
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
