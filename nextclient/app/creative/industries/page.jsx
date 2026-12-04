"use client";
import React from "react";
import Link from "next/link";
import { getCreativeValues } from "../../../components/creative/useCreative";
import GrowthCta from "../../../components/creative/GrowthCta";

export default function IndustriesPage(props = {}) {
    const { goContact, industries } = getCreativeValues(props);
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
            {"INDUSTRIES"}
          </div>
          <h1
            style={{
              font: "700 clamp(44px,5.4vw,76px)/1.02 'Outfit'",
              letterSpacing: "-.03em",
              margin: "20px 0 0",
              maxWidth: "900px",
              textWrap: "balance",
            }}
          >
            {"We speak your market's language."}
          </h1>
        </section>
        <section
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            padding: "40px clamp(18px,4vw,32px) clamp(56px,9vw,120px)",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill,minmax(min(100%,300px),1fr))",
              gap: "1px",
              background: "#D9D5CB",
              border: "1px solid #D9D5CB",
              borderRadius: "12px",
              overflow: "hidden",
            }}
          >
            {industries.map((i, index) => (
              <React.Fragment key={index}>
                <div
                  style={{
                    background: "#F4F2ED",
                    padding: "clamp(18px,4vw,32px) 28px",
                    minHeight: "240px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                  onMouseEnter={(e) =>
                    Object.assign(e.currentTarget.style, { background: "#fff" })
                  }
                  onMouseLeave={(e) => {
                    const base = {
                      background: "#F4F2ED",
                      padding: "clamp(18px,4vw,32px) 28px",
                      minHeight: "240px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "14px",
                    };
                    Object.keys({ background: "#fff" }).forEach((k) => {
                      e.currentTarget.style[k] = base[k] ?? "";
                    });
                  }}
                >
                  <span
                    style={{
                      font: "500 12px 'IBM Plex Mono'",
                      color: "#5B6675",
                    }}
                  >
                    {i.n}
                  </span>
                  <div
                    style={{
                      font: "500 23px/1.2 'Outfit'",
                      letterSpacing: "-.015em",
                    }}
                  >
                    {i.t}
                  </div>
                  <div
                    style={{
                      fontSize: "15px",
                      lineHeight: "1.6",
                      color: "#4A5565",
                      flex: "1",
                    }}
                  >
                    {i.d}
                  </div>
                  <Link
                    href={goContact}
                    style={{ fontWeight: "600", fontSize: "14px" }}
                  >
                    {"Talk to an industry lead →"}
                  </Link>
                </div>
              </React.Fragment>
            ))}
          </div>
        </section>

        <GrowthCta />
      </>
    );
}
