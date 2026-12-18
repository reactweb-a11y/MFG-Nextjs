"use client";
import React from "react";
import Link from "next/link";
import { getCreativeValues } from "./useCreative";
import GrowthCta from "./GrowthCta";

export default function PillarDetail(props = {}) {
  const { pl, pillarTabs, phases } = getCreativeValues(props);
  return (
    <>
      <section style={{ background: "#0A1626", color: "#fff" }}>
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            padding: "40px clamp(18px,4vw,32px) clamp(56px,9vw,96px)",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "6px",
              flexWrap: "wrap",
              marginBottom: "56px",
            }}
          >
            {pillarTabs.map((t, index) => (
              <React.Fragment key={index}>
                <Link
                  href={t.go}
                  style={{
                    padding: "10px 16px",
                    borderRadius: "999px",
                    font: "500 14px 'Outfit'",
                    border: `1px solid ${t.bd}`,
                    background: t.bg,
                    color: t.fg,
                  }}
                >
                  {t.name}
                </Link>
              </React.Fragment>
            ))}
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(min(100%,460px),1fr))",
              gap: "56px",
              alignItems: "end",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "center",
                  font: "500 12px 'IBM Plex Mono'",
                  letterSpacing: ".08em",
                  color: "rgba(255,255,255,.6)",
                }}
              >
                <span
                  style={{
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    background: pl.color,
                  }}
                ></span>
                {pl.n}
                {" — "}
                {pl.outcome}
              </div>
              <h1
                style={{
                  font: "700 clamp(44px,5.4vw,78px)/1.02 'Outfit'",
                  letterSpacing: "-.03em",
                  margin: "22px 0 0",
                  textWrap: "balance",
                }}
              >
                {pl.name}
              </h1>
            </div>
            <p
              style={{
                fontSize: "19px",
                lineHeight: "1.6",
                color: "rgba(255,255,255,.72)",
                margin: "0",
                maxWidth: "520px",
              }}
            >
              {pl.long}
            </p>
          </div>
        </div>
      </section>
      <section
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          padding: "clamp(56px,9vw,100px) clamp(18px,4vw,32px) 60px",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill,minmax(min(100%,360px),1fr))",
            gap: "24px",
          }}
        >
          {pl.items.map((it, index) => (
            <React.Fragment key={index}>
              <div
                style={{
                  background: "#fff",
                  border: "1px solid #E1DDD3",
                  borderRadius: "14px",
                  padding: "30px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <span
                  style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}
                >
                  {it.i}
                </span>
                <div
                  style={{
                    font: "500 24px/1.2 'Outfit'",
                    letterSpacing: "-.015em",
                  }}
                >
                  {it.t}
                </div>
                <div
                  style={{
                    fontSize: "15.5px",
                    lineHeight: "1.6",
                    color: "#4A5565",
                    flex: "1",
                  }}
                >
                  {it.d}
                </div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "6px",
                    paddingTop: "14px",
                    borderTop: "1px solid #ECE8DF",
                  }}
                >
                  {it.out.map((o, index) => (
                    <React.Fragment key={index}>
                      <span
                        style={{
                          font: "500 12px 'IBM Plex Mono'",
                          padding: "5px 9px",
                          background: "#F4F2ED",
                          borderRadius: "4px",
                          color: "#4A5565",
                        }}
                      >
                        {o}
                      </span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>
      <section
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          padding: "40px clamp(18px,4vw,32px) clamp(56px,9vw,120px)",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))",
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
            {"WHAT YOU CAN EXPECT"}
          </div>
          <h2
            style={{
              font: "700 clamp(30px,3vw,44px)/1.1 'Outfit'",
              letterSpacing: "-.03em",
              margin: "16px 0 0",
              textWrap: "balance",
            }}
          >
            {pl.promise}
          </h2>
        </div>
        <div style={{ display: "grid", borderTop: "2px solid #0A1626" }}>
          {phases.map((p, index) => (
            <React.Fragment key={index}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "56px 1fr auto",
                  gap: "16px",
                  padding: "20px 0",
                  borderBottom: "1px solid #E1DDD3",
                  alignItems: "baseline",
                }}
              >
                <span
                  style={{ font: "500 13px 'IBM Plex Mono'", color: "#5B6675" }}
                >
                  {p.n}
                </span>
                <span style={{ font: "500 18px 'Outfit'" }}>{p.title}</span>
                <span
                  style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}
                >
                  {p.time}
                </span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>

      <GrowthCta />
    </>
  );
}
