"use client";

import Link from "next/link";
const services = [
  {
    t: "Web Development",
    d: "Fast, accessible websites and portals that serve millions.",
    stack: "React · Next.js · Drupal",
    cat: "Build",
    go: "/it-solutions/services/web-development",
    tagBg: "light-blue",
  },
  {
    t: "Mobile App Development",
    d: "Native and cross-platform apps for citizens and teams.",
    stack: "Swift · Kotlin · Flutter",
    cat: "Build",
    go: "/it-solutions/services/mobile-app-development",
    tagBg: "light-blue",
  },
  {
    t: "CRM Development",
    d: "Case management and CRM tailored to your workflows.",
    stack: "Salesforce · Dynamics",
    cat: "Build",
    go: "/it-solutions/services/crm-development",
    tagBg: "light-blue",
  },
  {
    t: "SaaS Development",
    d: "Multi-tenant platforms engineered to scale.",
    stack: "Node · Go · Postgres",
    cat: "Build",
    go: "/it-solutions/services/saas-development",
    tagBg: "light-blue",
  },
  {
    t: "Cloud Computing",
    d: "Migration, landing zones and cost-optimized operations.",
    stack: "AWS · Azure · GCP",
    cat: "Cloud & Security",
    go: "/it-solutions/services/cloud-computing",
    tagBg: "light-teal",
  },
  {
    t: "Cyber Security",
    d: "Assessments, hardening, monitoring and incident readiness.",
    stack: "NIST · Zero Trust · SIEM",
    cat: "Cloud & Security",
    go: "/it-solutions/services/cyber-security",
    tagBg: "light-teal",
  },
  {
    t: "Database Management & Mining",
    d: "Data platforms, analytics and AI-ready pipelines.",
    stack: "Snowflake · SQL · Python",
    cat: "Data & Ops",
    go: "/it-solutions/services/database-management-mining",
    tagBg: "light-coral",
  },
  {
    t: "Managed Services",
    d: "24/7 support, monitoring and continuous improvement.",
    stack: "ITIL · SLAs · NOC",
    cat: "Data & Ops",
    go: "/it-solutions/services/managed-services",
    tagBg: "light-coral",
  },
];
export default function Page() {
  return (
    <>
      <section id="services" className="ui-container-56-3">
        {/* Section Heading */}

        <div className="ui-row-between-2">
          <div>
            <div className="ui-eyebrow-blue">01 — SERVICES</div>

            <h2 className="ui-section-title-12">
              Eight services. One team that owns the outcome.
            </h2>
          </div>
        </div>

        {/* Service Cards */}

        <div className="ui-grid-18">
          {services.map((s) => (
            <Link
              key={s.go}
              href={s.go}
              className="ui-button-light-interactive-4"
            >
              {/* Card Icon and Category */}

              <div className="ui-row-between-3">
                <span className="ui-decoration-52">
                  <span className="ui-decoration-coral-36" />

                  <span className="ui-decoration-yellow-38" />
                </span>

                <span className="ui-eyebrow-dark" data-tone={s.tagBg}>
                  {s.cat}
                </span>
              </div>

              {/* Service Title */}

              <div className="ui-eyebrow-4">{s.t}</div>

              {/* Service Description */}

              <div className="ui-body-copy-muted-15-5-3">{s.d}</div>

              {/* Technology Stack */}

              <div className="ui-body-copy-muted-2">{s.stack}</div>

              {/* Navigation CTA */}

              <div className="ui-row-between-12">
                <span className="ui-label-blue-2">Learn more</span>

                <span aria-hidden="true" className="ui-label-blue-3">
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
