"use client";
import React from "react";
import Link from "next/link";

const industries = [
  {
    t: "Healthcare",
    d: "Patient-first brands and compliant campaigns for providers and health systems.",
    l: "/creative/industries/healthcare",
    n: "01",
  },
  {
    t: "Dental",
    d: "Practice branding and local search that fills the appointment book.",
    l: "/creative/industries/dental-marketing",
    n: "02",
  },
  {
    t: "Financial Services",
    d: "Trust-building identity and performance media for lenders, insurers and fintech.",
    l: "/creative/industries/financial-services-marketing",
    n: "03",
  },
  {
    t: "Food & Beverage",
    d: "Menus, packaging, social and OOH that make people hungry.",
    l: "/creative/industries/food-and-beverage-marketing",
    n: "04",
  },
  {
    t: "Real Estate",
    d: "Launch campaigns and lead funnels for developers and brokerages.",
    l: "/creative/industries/real-estate-marketing",
    n: "05",
  },
  {
    t: "FMCG",
    d: "Shelf-ready packaging, TVCs and retail activation.",
    l: "/creative/industries/fmcg-marketing",
    n: "06",
  },
  {
    t: "Startups & SMBs",
    d: "From first logo to Series B brand refresh.",
    l: "/creative/industries/startups-and-smbs-marketing",
    n: "07",
  },
  {
    t: "Non-Profit & Public Sector",
    d: "Awareness campaigns and accessible communications that drive action.",
    l: "/creative/industries/nonprofit-and-public-sector-marketing",
    n: "08",
  },
];

export default function IndustriesPage() {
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
                  href={i.l}
                  style={{ fontWeight: "600", fontSize: "14px" }}
                >
                  {"Talk to an industry lead →"}
                </Link>
              </div>
            </React.Fragment>
          ))}
        </div>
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
