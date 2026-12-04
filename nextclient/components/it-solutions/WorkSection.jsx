"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const work = [
  {
    ind: "HEALTHCARE",
    title: "Patient portal rebuilt for accessibility and speed",
    tags: ["Web", "508"],
    img: "Portal screens",
    c: "#0D5BD7",
  },
  {
    ind: "FINANCIAL SERVICES",
    title: "CRM consolidation for a multi-branch lender",
    tags: ["CRM", "Data"],
    img: "CRM dashboard",
    c: "#00BFA6",
  },
  {
    ind: "ENTERPRISE",
    title: "Cloud migration with zero downtime",
    tags: ["Cloud", "Security"],
    img: "Architecture diagram",
    c: "#FFC400",
  },

  // Add more projects here
];

export default function WorkSection() {
  const pathname = usePathname();

  const isHomePage = pathname === "/it-solutions" ||
                     pathname === "/it-solutions/";

  const showViewAll = isHomePage;

  const visibleWork = isHomePage
    ? work.slice(0, 3)
    : work;

    

  return (
    <section
      id="work"
      style={{
        background: "#0B1220",
        color: "#fff",
      }}
    >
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
            marginBottom: "40px",
          }}
        >
          <div>
            <div
              style={{
                font: "500 12.5px 'IBM Plex Mono'",
                letterSpacing: ".08em",
                color: "#00BFA6",
              }}
            >
              {showViewAll ? "04 — SELECTED WORK" : "OUR WORK"}
            </div>

            <h2
              style={{
                font: "800 clamp(34px,3.8vw,54px)/1.05 'Outfit'",
                letterSpacing: "-.035em",
                margin: "14px 0 0",
              }}
            >
              Shipped, secured, supported.
            </h2>
          </div>

          {showViewAll && (
            <Link
              href="/it-solutions/work"
              style={{
                fontWeight: 600,
                fontSize: "15.5px",
                color: "#FFC400",
                textDecoration: "none",
              }}
            >
              All case studies →
            </Link>
          )}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(min(100%,360px),1fr))",
            gap: "22px",
          }}
        >
          {visibleWork.map((w, index) => (
            <article
              key={index}
              style={{
                background: "#121B2E",
                border: "1px solid rgba(255,255,255,.08)",
                borderRadius: "14px",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                color: "#fff",
                transition: "transform .25s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div
                style={{
                  aspectRatio: "16/10",
                  background: "#16213A",
                  borderBottom: `3px solid ${w.c}`,
                  position: "relative",
                  display: "flex",
                  alignItems: "flex-end",
                  padding: "16px",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: "18px 18px 46px",
                    borderRadius: "12px",
                    background:
                      "repeating-linear-gradient(135deg,#1B2742 0 12px,#18233B 12px 24px)",
                    border: "1px solid rgba(255,255,255,.08)",
                    display: "grid",
                    placeItems: "center",
                    font: "500 12px 'IBM Plex Mono'",
                    color: "rgba(255,255,255,.45)",
                  }}
                >
                  [ {w.img} ]
                </div>

                <span
                  style={{
                    position: "relative",
                    font: "500 11.5px 'IBM Plex Mono'",
                    padding: "5px 9px",
                    borderRadius: "6px",
                    background: "#0B1220",
                    color: "#fff",
                  }}
                >
                  {w.ind}
                </span>
              </div>

              <div
                style={{
                  padding: "22px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <div
                  style={{
                    font: "700 21px/1.3 'Outfit'",
                    letterSpacing: "-.015em",
                  }}
                >
                  {w.title}
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    flexWrap: "wrap",
                  }}
                >
                  {w.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        font: "500 12.5px 'Outfit'",
                        padding: "5px 11px",
                        border: "1px solid rgba(255,255,255,.18)",
                        borderRadius: "999px",
                        color: "rgba(255,255,255,.8)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}