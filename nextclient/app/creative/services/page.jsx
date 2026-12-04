"use client";
import React from "react";
import Link from "next/link";
import { getCreativeValues } from "../../../components/creative/useCreative";
import GrowthCta from "../../../components/creative/GrowthCta";

export default function ServicesPage(props = {}) {
    const { pillars } = getCreativeValues(props);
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
                  <Link
                    href={p.go}
                    style={{
                      alignSelf: "flex-start",
                      marginTop: "8px",
                      padding: "14px 20px",
                      background: "#0A1626",
                      color: "#fff",
                      borderRadius: "6px",
                      fontWeight: "600",
                      fontSize: "15px",
                    }}
                    onMouseEnter={(e) =>
                      Object.assign(e.currentTarget.style, {
                        background: "#1B2D45",
                        color: "#fff",
                      })
                    }
                    onMouseLeave={(e) => {
                      const base = {
                        alignSelf: "flex-start",
                        marginTop: "8px",
                        padding: "14px 20px",
                        background: "#0A1626",
                        color: "#fff",
                        borderRadius: "6px",
                        fontWeight: "600",
                        fontSize: "15px",
                      };
                      Object.keys({
                        background: "#1B2D45",
                        color: "#fff",
                      }).forEach((k) => {
                        e.currentTarget.style[k] = base[k] ?? "";
                      });
                    }}
                  >
                    {"Explore "}
                    {p.short}
                    {" →"}
                  </Link>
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
                  {p.items.map((it, index) => (
                    <React.Fragment key={index}>
                      <div style={{ background: "#FBFAF7", padding: "20px" }}>
                        <div
                          style={{
                            font: "500 16px/1.3 'Outfit'",
                            marginBottom: "6px",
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
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </React.Fragment>
          ))}
        </section>

        <GrowthCta />
      </>
    );
}
