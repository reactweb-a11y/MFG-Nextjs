"use client";
import React from "react";
import { getCreativeValues } from "../../../components/creative/useCreative";
import GrowthCta from "../../../components/creative/GrowthCta";

export default function AboutPage(props = {}) {
    const { stats, values, offices } = getCreativeValues(props);
    return (
      <>
        <section style={{ background: "#0A1626", color: "#fff" }}>
          <div
            style={{
              maxWidth: "1320px",
              margin: "0 auto",
              padding: "clamp(56px,9vw,110px) clamp(18px,4vw,32px)",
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
                  font: "500 12px 'IBM Plex Mono'",
                  letterSpacing: ".08em",
                  color: "#00BFA6",
                }}
              >
                {"ABOUT · SINCE 2010"}
              </div>
              <h1
                style={{
                  font: "700 clamp(44px,5.4vw,76px)/1.02 'Outfit'",
                  letterSpacing: "-.03em",
                  margin: "20px 0 0",
                  textWrap: "balance",
                }}
              >
                {"Creative people with an "}
                <span style={{ color: "#FF5A4D" }}>{"operator's"}</span>
                {" mindset."}
              </h1>
            </div>
            <p
              style={{
                fontSize: "19px",
                lineHeight: "1.6",
                color: "rgba(255,255,255,.72)",
                margin: "0",
                maxWidth: "540px",
              }}
            >
              {
                "Mindframe Global started in Mumbai in 2010 and now works from San Ramon, California and Tempe, Arizona. 350+ clients later, we still measure ourselves by one thing: did the work move the business?"
              }
            </p>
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
              gridTemplateColumns:
                "repeat(auto-fit,minmax(min(100%,220px),1fr))",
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
                  <div style={{ font: "700 56px/1 'Outfit'" }}>{m.v}</div>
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
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            padding: "clamp(56px,9vw,110px) clamp(18px,4vw,32px)",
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
            {"WHAT WE BELIEVE"}
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(min(100%,280px),1fr))",
              gap: "40px",
              marginTop: "32px",
            }}
          >
            {values.map((v, index) => (
              <React.Fragment key={index}>
                <div
                  style={{ borderTop: "2px solid #0A1626", paddingTop: "22px" }}
                >
                  <div style={{ font: "700 34px/1.1 'Outfit'" }}>{v.t}</div>
                  <div
                    style={{
                      fontSize: "16px",
                      lineHeight: "1.6",
                      color: "#4A5565",
                      marginTop: "12px",
                    }}
                  >
                    {v.d}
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
            padding: "0 clamp(18px,4vw,32px) clamp(56px,9vw,120px)",
            width: "100%",
          }}
        >
          <div
            style={{
              font: "500 12px 'IBM Plex Mono'",
              letterSpacing: ".08em",
              color: "#0D5BD7",
              marginBottom: "24px",
            }}
          >
            {"OFFICES"}
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(min(100%,300px),1fr))",
              gap: "24px",
            }}
          >
            {offices.map((o, index) => (
              <React.Fragment key={index}>
                <div
                  style={{
                    background: "#fff",
                    border: "1px solid #E1DDD3",
                    borderRadius: "14px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      aspectRatio: "16/9",
                      background:
                        "repeating-linear-gradient(135deg,#E8E5DD 0 12px,#EFECE5 12px 24px)",
                      display: "flex",
                      alignItems: "flex-end",
                      padding: "14px",
                      font: "500 11.5px 'IBM Plex Mono'",
                      color: "#7A828E",
                    }}
                  >
                    {"[ "}
                    {o.city}
                    {" office photo ]"}
                  </div>
                  <div style={{ padding: "24px" }}>
                    <div
                      style={{
                        font: "500 12px 'IBM Plex Mono'",
                        color: "#0D5BD7",
                        letterSpacing: ".06em",
                      }}
                    >
                      {o.role}
                    </div>
                    <div style={{ font: "500 22px 'Outfit'", margin: "8px 0" }}>
                      {o.city}
                    </div>
                    <div
                      style={{
                        fontSize: "14.5px",
                        lineHeight: "1.55",
                        color: "#4A5565",
                      }}
                    >
                      {o.addr}
                    </div>
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </section>

        <GrowthCta />
      </>
    );
}
