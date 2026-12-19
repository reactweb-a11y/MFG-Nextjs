"use client";

import Link from "next/link";

const services = [
  {
    t: "Web Development",
    d: "Fast, accessible websites and portals that serve millions.",
    stack: "React · Next.js · Drupal",
    cat: "Build",
    go: "/it-solutions/services/web-development",
    c1: "#FF5A4D",
    c2: "#FFC400",
    tagBg: "#E3ECFF",
  },
  {
    t: "Mobile App Development",
    d: "Native and cross-platform apps for citizens and teams.",
    stack: "Swift · Kotlin · Flutter",
    cat: "Build",
    go: "/it-solutions/services/mobile-app-development",
    c1: "#FF5A4D",
    c2: "#FFC400",
    tagBg: "#E3ECFF",
  },
  {
    t: "CRM Development",
    d: "Case management and CRM tailored to your workflows.",
    stack: "Salesforce · Dynamics",
    cat: "Build",
    go: "/it-solutions/services/crm-development",
    c1: "#FF5A4D",
    c2: "#FFC400",
    tagBg: "#E3ECFF",
  },
  {
    t: "SaaS Development",
    d: "Multi-tenant platforms engineered to scale.",
    stack: "Node · Go · Postgres",
    cat: "Build",
    go: "/it-solutions/services/saas-development",
    c1: "#FF5A4D",
    c2: "#FFC400",
    tagBg: "#E3ECFF",
  },
  {
    t: "Cloud Computing",
    d: "Migration, landing zones and cost-optimized operations.",
    stack: "AWS · Azure · GCP",
    cat: "Cloud & Security",
    go: "/it-solutions/services/cloud-computing",
    c1: "#FF5A4D",
    c2: "#FFC400",
    tagBg: "#D9F6F1",
  },
  {
    t: "Cyber Security",
    d: "Assessments, hardening, monitoring and incident readiness.",
    stack: "NIST · Zero Trust · SIEM",
    cat: "Cloud & Security",
    go: "/it-solutions/services/cyber-security",
    c1: "#FF5A4D",
    c2: "#FFC400",
    tagBg: "#D9F6F1",
  },
  {
    t: "Database Management & Mining",
    d: "Data platforms, analytics and AI-ready pipelines.",
    stack: "Snowflake · SQL · Python",
    cat: "Data & Ops",
    go: "/it-solutions/services/database-management-mining",
    c1: "#FF5A4D",
    c2: "#FFC400",
    tagBg: "#FFE6E3",
  },
  {
    t: "Managed Services",
    d: "24/7 support, monitoring and continuous improvement.",
    stack: "ITIL · SLAs · NOC",
    cat: "Data & Ops",
    go: "/it-solutions/services/managed-services",
    c1: "#FF5A4D",
    c2: "#FFC400",
    tagBg: "#FFE6E3",
  },
];

export default function Page() {
  return (
    <>
      <section
        id="services"
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          padding: "clamp(56px,9vw,110px) clamp(18px,4vw,32px) 90px",
          width: "100%",
        }}
      >
        {/* Section Heading */}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "end",
            gap: "24px 48px",
            flexWrap: "wrap",
            marginBottom: "40px",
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
              01 — SERVICES
            </div>

            <h2
              style={{
                font: "800 clamp(34px,3.8vw,54px)/1.05 'Outfit'",
                letterSpacing: "-.035em",
                margin: "14px 0 0",
                maxWidth: "680px",
                textWrap: "balance",
              }}
            >
              Eight services. One team that owns the outcome.
            </h2>
          </div>
        </div>

        {/* Service Cards */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill,minmax(min(100%,290px),1fr))",
            gap: "18px",
          }}
        >
          {services.map((s) => (
            <Link
              key={s.go}
              href={s.go}
              style={{
                background: "#fff",
                border: "1px solid #E1E7F3",
                borderRadius: "14px",
                padding: "26px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                minHeight: "290px",
                color: "#0B1220",
                textDecoration: "none",
                cursor: "pointer",
                transition: "transform .25s,box-shadow .25s,border-color .25s",
                animation: "itIn .35s ease both",
              }}
              onMouseEnter={(e) => {
                Object.assign(e.currentTarget.style, {
                  transform: "translateY(-5px)",
                  boxShadow: "0 24px 50px rgba(13,91,215,.14)",
                  borderColor: "#C9D7F5",
                  color: "#0B1220",
                });
              }}
              onMouseLeave={(e) => {
                Object.assign(e.currentTarget.style, {
                  transform: "translateY(0)",
                  boxShadow: "none",
                  borderColor: "#E1E7F3",
                  color: "#0B1220",
                });
              }}
            >
              {/* Card Icon and Category */}

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <span
                  style={{
                    position: "relative",
                    width: "52px",
                    height: "52px",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      left: "0",
                      top: "6px",
                      width: "36px",
                      height: "42px",
                      borderRadius: "10px 10px 10px 3px",
                      background: s.c1,
                    }}
                  />

                  <span
                    style={{
                      position: "absolute",
                      left: "14px",
                      top: "0",
                      width: "38px",
                      height: "36px",
                      borderRadius: "10px",
                      background: s.c2,
                      opacity: ".9",
                    }}
                  />
                </span>

                <span
                  style={{
                    font: "500 11px 'IBM Plex Mono'",
                    padding: "5px 9px",
                    borderRadius: "6px",
                    background: s.tagBg,
                    color: "#0B1220",
                  }}
                >
                  {s.cat}
                </span>
              </div>

              {/* Service Title */}

              <div
                style={{
                  font: "700 23px/1.15 'Outfit'",
                  letterSpacing: "-.02em",
                }}
              >
                {s.t}
              </div>

              {/* Service Description */}

              <div
                style={{
                  fontSize: "15.5px",
                  lineHeight: "1.55",
                  color: "#4A5565",
                  flex: "1",
                }}
              >
                {s.d}
              </div>

              {/* Technology Stack */}

              <div
                style={{
                  font: "500 12px 'IBM Plex Mono'",
                  color: "#5B6675",
                  paddingTop: "14px",
                  borderTop: "1px solid #EDF1F7",
                }}
              >
                {s.stack}
              </div>

              {/* Navigation CTA */}

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <span
                  style={{
                    font: "600 14px 'Outfit'",
                    color: "#0D5BD7",
                  }}
                >
                  Learn more
                </span>

                <span
                  aria-hidden="true"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    background: "#EEF3FF",
                    color: "#0D5BD7",
                    display: "grid",
                    placeItems: "center",
                    fontWeight: "700",
                  }}
                >
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
