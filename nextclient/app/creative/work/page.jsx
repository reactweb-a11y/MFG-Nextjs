"use client";
import React, { useState } from "react";
import Link from "next/link";
import { creativeWork } from "../../../data/creativeWork";

export default function WorkPage() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Creative", "Branding", "Performance"];
  const workList =
    filter === "All"
      ? creativeWork
      : creativeWork.filter((work) => work.pillar === filter);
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
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                style={{
                  padding: "10px 16px",
                  borderRadius: "999px",
                  font: "500 14px 'Outfit'",
                  cursor: "pointer",
                  border: `1px solid ${filter === f ? "#0A1626" : "#D2CEC4"}`,
                  background: filter === f ? "#0A1626" : "#fff",
                  color: filter === f ? "#fff" : "#0A1626",
                }}
                type="button"
              >
                {f}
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
          gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,380px),1fr))",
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
                  background: w.image
                    ? `center / cover no-repeat url("${w.image}")`
                    : "repeating-linear-gradient(135deg,#E8E5DD 0 12px,#EFECE5 12px 24px)",
                  border: "1px solid #DDD9CF",
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "space-between",
                  padding: "16px",
                  font: "500 11.5px 'IBM Plex Mono'",
                  color: "#7A828E",
                }}
              >
                <span>{!w.image && w.img}</span>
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
