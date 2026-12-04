"use client";
import React from "react";
import useCreative from "../../../components/creative/useCreative";
import GrowthCta from "../../../components/creative/GrowthCta";

export default function WorkPage(props = {}) {
    const { filters, workList } = useCreative(props);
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
            {"OUR WORK"}
          </div>
          <h1
            style={{
              font: "700 clamp(44px,5.4vw,76px)/1.02 'Outfit'",
              letterSpacing: "-.03em",
              margin: "20px 0 40px",
              maxWidth: "900px",
              textWrap: "balance",
            }}
          >
            {"810 projects. A few we "}
            <span style={{ color: "#FF5A4D" }}>{"love"}</span>
            {" talking about."}
          </h1>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {filters.map((f, index) => (
              <React.Fragment key={index}>
                <button
                  onClick={f.pick}
                  style={{
                    padding: "10px 16px",
                    borderRadius: "999px",
                    font: "500 14px 'Outfit'",
                    cursor: "pointer",
                    border: `1px solid ${f.bd}`,
                    background: f.bg,
                    color: f.fg,
                  }}
                  type="button"
                >
                  {f.label}
                </button>
              </React.Fragment>
            ))}
          </div>
        </section>
        <section
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            padding: "24px clamp(18px,4vw,32px) clamp(56px,9vw,120px)",
            width: "100%",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill,minmax(min(100%,380px),1fr))",
            gap: "40px 28px",
          }}
        >
          {workList.map((w, index) => (
            <React.Fragment key={index}>
              <article
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  color: "#0A1626",
                  animation: "mfin .3s ease both",
                }}
                onMouseEnter={(e) =>
                  Object.assign(e.currentTarget.style, { color: "#0D5BD7" })
                }
                onMouseLeave={(e) => {
                  const base = {
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                    color: "#0A1626",
                    animation: "mfin .3s ease both",
                  };
                  Object.keys({ color: "#0D5BD7" }).forEach((k) => {
                    e.currentTarget.style[k] = base[k] ?? "";
                  });
                }}
              >
                <div
                  style={{
                    aspectRatio: "4/3",
                    borderRadius: "10px",
                    background:
                      "repeating-linear-gradient(135deg,#E8E5DD 0 12px,#EFECE5 12px 24px)",
                    border: "1px solid #DDD9CF",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                    padding: "16px",
                    font: "500 11.5px 'IBM Plex Mono'",
                    color: "#7A828E",
                  }}
                >
                  <span>
                    {"[ "}
                    {w.img}
                    {" ]"}
                  </span>
                  <span
                    style={{
                      padding: "4px 8px",
                      background: "#fff",
                      borderRadius: "4px",
                      color: "#0A1626",
                    }}
                  >
                    {w.pillar}
                  </span>
                </div>
                <div
                  style={{
                    font: "500 12px 'IBM Plex Mono'",
                    letterSpacing: ".06em",
                    color: "#5B6675",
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
                          border: "1px solid #D2CEC4",
                          borderRadius: "999px",
                          color: "#4A5565",
                        }}
                      >
                        {t}
                      </span>
                    </React.Fragment>
                  ))}
                </div>
              </article>
            </React.Fragment>
          ))}
        </section>

        <GrowthCta />
      </>
    );
}
