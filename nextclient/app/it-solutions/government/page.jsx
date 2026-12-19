"use client";
import React from "react";
const govCards = [
  {
    k: "NAICS",
    v: "541511 · 541512 · 541519",
    c: "#0D5BD7",
  },
  {
    k: "UEI / CAGE",
    v: "[ to be added ]",
    c: "#00BFA6",
  },
  {
    k: "VEHICLES",
    v: "GSA MAS (target) · state master agreements",
    c: "#FFC400",
  },
  {
    k: "COMPLIANCE",
    v: "NIST 800-53 · Section 508 · WCAG 2.2 AA",
    c: "#FF5A4D",
  },
  {
    k: "EXPERIENCE",
    v: "16 years · 810 projects · 350+ clients",
    c: "#0D5BD7",
  },
  {
    k: "OFFICES",
    v: "San Ramon, CA · Tempe, AZ · Mumbai",
    c: "#00BFA6",
  },
];

export default function Page() {
  return (
    <>
      <section
        id={"gov"}
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          padding: "clamp(56px,9vw,110px) clamp(18px,4vw,32px) 90px",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,440px),1fr))",
          gap: "48px 72px",
        }}
      >
        <div>
          <div
            style={{
              font: "500 12.5px 'IBM Plex Mono'",
              letterSpacing: ".08em",
              color: "#0D5BD7",
            }}
          >
            {"03 — FOR GOVERNMENT BUYERS"}
          </div>
          <h2
            style={{
              font: "800 clamp(34px,3.8vw,54px)/1.05 'Outfit'",
              letterSpacing: "-.035em",
              margin: "14px 0 18px",
              textWrap: "balance",
            }}
          >
            {"Easy to find. Easy to vet. Easy to buy."}
          </h2>
          <p
            style={{
              fontSize: "18px",
              lineHeight: "1.6",
              color: "#4A5565",
              margin: "0 0 30px",
              maxWidth: "480px",
            }}
          >
            {
              "Everything a contracting officer or program manager needs on one screen, with no sales call required."
            }
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <a
              style={{
                padding: "15px 20px",
                background: "#0D5BD7",
                color: "#fff",
                borderRadius: "12px",
                fontWeight: "600",
                fontSize: "15.5px",
              }}
              aria-disabled={"true"}
              title={"Destination not supplied in original design"}
              onMouseEnter={(e) =>
                Object.assign(e.currentTarget.style, {
                  background: "#0A4BB5",
                  color: "#fff",
                })
              }
              onMouseLeave={(e) => {
                const base = {
                  padding: "15px 20px",
                  background: "#0D5BD7",
                  color: "#fff",
                  borderRadius: "12px",
                  fontWeight: "600",
                  fontSize: "15.5px",
                };
                Object.keys({ background: "#0A4BB5", color: "#fff" }).forEach(
                  (k) => {
                    e.currentTarget.style[k] = base[k] ?? "";
                  },
                );
              }}
            >
              {"Download capability statement"}
            </a>
            <a
              style={{
                padding: "15px 20px",
                background: "#fff",
                border: "1.5px solid #D5DDEC",
                color: "#0B1220",
                borderRadius: "12px",
                fontWeight: "600",
                fontSize: "15.5px",
              }}
              aria-disabled={"true"}
              title={"Destination not supplied in original design"}
              onMouseEnter={(e) =>
                Object.assign(e.currentTarget.style, {
                  borderColor: "#0D5BD7",
                  color: "#0D5BD7",
                })
              }
              onMouseLeave={(e) => {
                const base = {
                  padding: "15px 20px",
                  background: "#fff",
                  border: "1.5px solid #D5DDEC",
                  color: "#0B1220",
                  borderRadius: "12px",
                  fontWeight: "600",
                  fontSize: "15.5px",
                };
                Object.keys({
                  borderColor: "#0D5BD7",
                  color: "#0D5BD7",
                }).forEach((k) => {
                  e.currentTarget.style[k] = base[k] ?? "";
                });
              }}
            >
              {"Verify on SAM.gov ↗"}
            </a>
          </div>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,230px),1fr))",
            gap: "14px",
          }}
        >
          {govCards.map((g, index) => (
            <React.Fragment key={index}>
              <div
                style={{
                  background: "#fff",
                  border: "1px solid #E1E7F3",
                  borderRadius: "18px",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  borderTop: `4px solid ${g.c}`,
                }}
              >
                <span
                  style={{
                    font: "500 11.5px 'IBM Plex Mono'",
                    letterSpacing: ".06em",
                    color: "#5B6675",
                  }}
                >
                  {g.k}
                </span>
                <span style={{ font: "600 17px/1.35 'Outfit'" }}>{g.v}</span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>
    </>
  );
}
