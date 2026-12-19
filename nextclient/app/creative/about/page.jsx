"use client";
import React from "react";
import Link from "next/link";

const stats = [
  {
    v: "16",
    k: "YEARS IN BUSINESS",
  },
  {
    v: "350+",
    k: "SATISFIED CLIENTS",
  },
  {
    v: "810",
    k: "PROJECTS DELIVERED",
  },
  {
    v: "3",
    k: "OFFICES · US & INDIA",
  },
];
const values = [
  {
    t: "Strategy before style.",
    d: "Every concept starts from a business problem, not a mood board.",
  },
  {
    t: "Measure what matters.",
    d: "We agree on outcomes up front and report against them every month.",
  },
  {
    t: "Senior people, start to finish.",
    d: "The strategists in the pitch are the people doing the work.",
  },
];
const offices = [
  {
    role: "US · CALIFORNIA",
    city: "San Ramon",
    addr: "Bishop Ranch 3, 2603 Camino Ramon, Suite 200, San Ramon, CA 94583",
  },
  {
    role: "US · ARIZONA",
    city: "Tempe",
    addr: "740 W University Drive, Tempe, AZ",
  },
  {
    role: "HEAD OFFICE",
    city: "Mumbai",
    addr: "Mumbai, Maharashtra, India",
  },
];

export default function AboutPage() {
  return (
    <>
      <section style={{ background: "#0A1626", color: "#fff" }}>
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            padding: "clamp(56px,9vw,110px) clamp(18px,4vw,32px)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,460px),1fr))",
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
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))",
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
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,280px),1fr))",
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
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))",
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
