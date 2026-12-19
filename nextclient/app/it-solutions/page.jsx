"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import WorkSection from "../../components/it-solutions/WorkSection";

// All static home sections live here. Only the portfolio uses shared data.

const bars = Array.from(
  {
    length: 18,
  },
  (_, index) => index + 1,
);
const marquee = [
  {
    t: "AWS",
    c: "blue",
  },
  {
    t: "Microsoft Azure",
    c: "teal",
  },
  {
    t: "Google Cloud",
    c: "yellow",
  },
  {
    t: "Salesforce",
    c: "coral",
  },
  {
    t: "React",
    c: "blue",
  },
  {
    t: "Kotlin",
    c: "teal",
  },
  {
    t: "Swift",
    c: "yellow",
  },
  {
    t: "Terraform",
    c: "coral",
  },
  {
    t: "Kubernetes",
    c: "blue",
  },
  {
    t: "PostgreSQL",
    c: "teal",
  },
  {
    t: "AWS",
    c: "blue",
  },
  {
    t: "Microsoft Azure",
    c: "teal",
  },
  {
    t: "Google Cloud",
    c: "yellow",
  },
  {
    t: "Salesforce",
    c: "coral",
  },
  {
    t: "React",
    c: "blue",
  },
  {
    t: "Kotlin",
    c: "teal",
  },
  {
    t: "Swift",
    c: "yellow",
  },
  {
    t: "Terraform",
    c: "coral",
  },
  {
    t: "Kubernetes",
    c: "blue",
  },
  {
    t: "PostgreSQL",
    c: "teal",
  },
];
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
const plans = {
  mod: {
    title: "Legacy system modernization",
    steps: [
      [
        "APPROACH",
        "Phased migration to cloud-native services with zero-downtime cutover",
      ],
      [
        "TEAM",
        "Delivery lead, architect, 3 engineers, UX researcher, 508 specialist",
      ],
      ["TIMELINE", "Discovery 4 wks → MVP 12 wks → phased rollout"],
      ["COMPLIANCE", "NIST 800-53 Moderate, WCAG 2.2 AA, ATO support"],
      ["VEHICLE", "Small-business set-aside or GSA MAS"],
    ],
  },
  sec: {
    title: "Cloud migration & cyber hardening",
    steps: [
      ["APPROACH", "Assess → landing zone → migrate in waves → monitor"],
      ["TEAM", "Cloud architect, DevSecOps engineers, security analyst"],
      ["TIMELINE", "Assessment 3 wks → 6-week migration waves"],
      ["COMPLIANCE", "FedRAMP-aligned, NIST 800-53, zero-trust"],
      ["VEHICLE", "GSA MAS or state master agreement"],
    ],
  },
  app: {
    title: "Citizen-facing mobile app",
    steps: [
      ["APPROACH", "Research-led design, cross-platform build, phased release"],
      ["TEAM", "Product designer, 2 mobile engineers, QA, accessibility lead"],
      ["TIMELINE", "Design 5 wks → build 14 wks → pilot"],
      ["COMPLIANCE", "Section 508, privacy-by-design, pen-tested"],
      ["VEHICLE", "Direct award or GSA MAS"],
    ],
  },
};
const sampleQueries = [
  "Modernize our claims portal",
  "Migrate to cloud securely",
  "A citizen mobile app",
];
const govCards = [
  {
    k: "NAICS",
    v: "541511 · 541512 · 541519",
    c: "blue",
  },
  {
    k: "UEI / CAGE",
    v: "[ to be added ]",
    c: "teal",
  },
  {
    k: "VEHICLES",
    v: "GSA MAS (target) · state master agreements",
    c: "yellow",
  },
  {
    k: "COMPLIANCE",
    v: "NIST 800-53 · Section 508 · WCAG 2.2 AA",
    c: "coral",
  },
  {
    k: "EXPERIENCE",
    v: "16 years · 810 projects · 350+ clients",
    c: "blue",
  },
  {
    k: "OFFICES",
    v: "San Ramon, CA · Tempe, AZ · Mumbai",
    c: "teal",
  },
];
const phases = [
  {
    n: "01",
    c: "blue",
    time: "WEEK 1–4",
    title: "Discover",
    body: "Requirements, risks and a delivery plan with clear milestones.",
  },
  {
    n: "02",
    c: "teal",
    time: "SPRINTS",
    title: "Build",
    body: "Two-week sprints with demos and transparent reporting.",
  },
  {
    n: "03",
    c: "yellow",
    time: "PRE-LAUNCH",
    title: "Secure & Test",
    body: "Security, accessibility and performance testing.",
  },
  {
    n: "04",
    c: "coral",
    time: "ONGOING",
    title: "Operate",
    body: "Managed services, monitoring and continuous improvement.",
  },
];

// Editable IT enquiry options.
const intentOptions = [
  "RFP / RFI",
  "Software Development",
  "Cloud & Infrastructure",
  "Cybersecurity",
  "AI & Automation",
  "Other",
];
export default function ITHomePage() {
  // AIScopeSection interactions
  const [query, setQuery] = useState("");
  const [plan, setPlan] = useState(null);
  function run(value = query) {
    if (typeof value !== "string") value = query;
    if (!value.trim()) return;
    setQuery(value);
    setPlan(
      /app|mobile|citizen/i.test(value)
        ? plans.app
        : /cloud|cyber|secur|migrat/i.test(value)
          ? plans.sec
          : plans.mod,
    );
  }
  const onInput = (e) => setQuery(e.target.value);
  const onKey = (e) => {
    if (e.key === "Enter") run();
  };
  const samples = sampleQueries.map((label) => ({
    label,
    pick: () => run(label),
  }));
  const isIdle = !plan;
  const isDone = !!plan;
  const planTitle = plan?.title;
  const steps = (plan?.steps || []).map(([k, v]) => ({
    k,
    v,
  }));
  const reset = () => {
    setQuery("");
    setPlan(null);
  };

  // ContactSection interactions
  const [intents, setIntents] = useState([]);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const inFlight = useRef(false);
  const toggleIntent = (label) => {
    setIntents((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label],
    );
  };
  const resetForm = () => {
    setIntents([]);
    setFormError("");
    setSent(false);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (inFlight.current) return;
    const fields = new FormData(e.currentTarget);
    const data = {
      name: String(fields.get("name") || "").trim(),
      company: String(fields.get("company") || "").trim(),
      email: String(fields.get("email") || "").trim(),
      anything: String(fields.get("anything") || "").trim(),
      intents,
    };
    if (!data.name || !data.email || !data.anything) {
      setFormError("Please enter your name, email and project requirements.");
      return;
    }
    inFlight.current = true;
    setSubmitting(true);
    setFormError("");
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) throw new Error("API URL is not configured.");
      const response = await fetch(
        `${apiUrl.replace(/\/$/, "")}/contact/sendITFormMail`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) {
        throw new Error(result?.message || "Unable to submit your request.");
      }
      setSent(true);
    } catch (error) {
      setFormError(error.message || "Something went wrong. Please try again.");
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  };
  return (
    <>
      {/* Hero */}

      <section className="it-home-hero-section">
        <div className="it-home-decoration"></div>
        <div className="it-home-container">
          <div>
            <div className="it-home-card">
              <span className="it-home-label">{"NEW"}</span>
              {"Quick project scoping for agencies & enterprises"}
            </div>
            <h1 className="it-home-page-title">
              {"Technology that performs, protects and "}
              <span className="ui-text-blue">{"scales"}</span>
              {"."}
            </h1>
            <p className="ui-body-copy-muted-19-3">
              {
                "Mind Frame IT Solutions builds secure web, mobile, cloud and enterprise systems for government agencies and growing businesses, backed by 16 years of delivery."
              }
            </p>
            <div className="ui-row-wrap">
              <Link
                href={"/it-solutions/ai-scope"}
                className="it-home-scope-my-project-link"
              >
                {"Scope my project "}
                <span>{"✦"}</span>
              </Link>
              <Link
                href={"/it-solutions/government"}
                className="it-home-capability-statement-link"
              >
                <span className="it-home-label-2">{"PDF"}</span>
                {"Capability statement"}
              </Link>
            </div>
          </div>
          <div className="it-hero-bento it-home-it-hero-bento">
            <div className="it-hero-big it-home-it-hero-big">
              <div className="it-home-row-2">
                <span className="ui-row-center-8-2">
                  <span className="it-home-shape"></span>
                  {"LIVE · CITIZEN PORTAL"}
                </span>
                <span>{"us-gov-west"}</span>
              </div>
              <div className="it-home-row-3">
                <div>
                  <div className="it-home-text">
                    {"99.98"}
                    <span className="it-home-label-3">{"%"}</span>
                  </div>
                  <div className="it-home-text-2">{"UPTIME"}</div>
                </div>
                <div>
                  <div className="it-home-text-3">
                    {"0.8"}
                    <span className="it-home-label-4">{"s"}</span>
                  </div>
                  <div className="it-home-text-2">{"AVG LOAD"}</div>
                </div>
                <div>
                  <div className="it-home-text-4">{"AA"}</div>
                  <div className="it-home-text-2">{"WCAG 2.2"}</div>
                </div>
              </div>
              <div className="it-home-row-4">
                {bars.map((b, index) => (
                  <React.Fragment key={index}>
                    <span data-bar={b} className="it-home-detail-2"></span>
                  </React.Fragment>
                ))}
              </div>
              <span className="it-home-decoration-2">
                {"Illustrative dashboard"}
              </span>
            </div>
            <div className="it-hero-small it-home-it-hero-small">
              <span className="it-home-label-5">{"SECURITY"}</span>
              <span className="it-home-label-6">{"Zero-trust by default"}</span>
            </div>
            <div className="it-hero-small it-home-it-hero-small-2">
              <span className="it-home-label-5">{"CLOUD"}</span>
              <span className="it-home-label-6">{"AWS · Azure · GCP"}</span>
            </div>
            <div className="it-hero-mid it-home-it-hero-mid">
              <span className="it-home-label-7">{"DELIVERY"}</span>
              <span className="it-home-label-6">
                {"810 projects since 2010"}
              </span>
            </div>
            <div className="it-hero-mid it-home-it-hero-mid-2">
              <span>
                <span className="ui-text-blue">{"$"}</span>
                {" mf deploy --env=prod --secure"}
              </span>
              <span>
                <span className="it-home-highlight-2">{"✓"}</span>
                {" 214 tests · "}
                <span className="it-home-highlight-2">{"✓"}</span>
                {" scan clean · "}
                <span className="ui-text-blue">{"live"}</span>
                <span className="it-home-detail-3">{"_"}</span>
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="it-home-content-section">
        <div className="it-home-row-5">
          {marquee.map((m, index) => (
            <React.Fragment key={index}>
              <span className="it-home-label-8">
                <span className="it-home-shape-2" data-tone={m.c}></span>
                {m.t}
              </span>
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* Services */}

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

      {/* AIScope */}

      <div>
        <section id={"ai"} className="ui-section-3">
          <div className="ui-container-2">
            <div className="ui-decoration-7"></div>
            <div className="ui-decoration-8">
              <span className="ui-detail-2"></span>
              <span className="ui-detail-3"></span>
              <span className="ui-detail-4"></span>
              <span className="ui-detail-5"></span>
            </div>
            <div className="ui-grid-adaptive-48">
              <div>
                <div className="ui-eyebrow-teal">{"02 — QUICK SCOPE ✦"}</div>
                <h2 className="ui-section-title-10">
                  {"Describe the mission. Get a draft scope in seconds."}
                </h2>
                <p className="ui-body-copy-muted-18-3">
                  {
                    "Our template-based planner turns a plain-English need into an approach, team, timeline and compliance checklist. A solutions architect then reviews it with you."
                  }
                </p>
              </div>
              <div className="ui-card-white-3">
                <div className="ui-row-center-8">
                  <input
                    value={query}
                    onChange={onInput}
                    onKeyDown={onKey}
                    placeholder={"e.g. Move our licensing system to the cloud"}
                    className="ui-input"
                  />
                  <button
                    onClick={run}
                    className="ui-button-primary-interactive"
                    type="button"
                  >
                    {"Generate ✦"}
                  </button>
                </div>
                <div className="ui-row-wrap-8-2">
                  {samples.map((s, index) => (
                    <React.Fragment key={index}>
                      <button
                        onClick={s.pick}
                        className="ui-button-light-interactive-2"
                        type="button"
                      >
                        {s.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <div className="ui-card-soft">
                  {isIdle && (
                    <>
                      <div className="ui-grid-16-3">
                        <span>{"APPROACH"}</span>
                        <span className="ui-detail-6"></span>
                        <span>{"TEAM"}</span>
                        <span className="ui-decoration-70"></span>
                        <span>{"TIMELINE"}</span>
                        <span className="ui-decoration-50"></span>
                        <span>{"COMPLIANCE"}</span>
                        <span className="ui-decoration-80"></span>
                        <span>{"VEHICLE"}</span>
                        <span className="ui-decoration-40"></span>
                      </div>
                    </>
                  )}

                  {isDone && (
                    <>
                      <div className="ui-eyebrow-coral-2">{"DRAFT SCOPE"}</div>
                      <div className="ui-body-copy-3">{planTitle}</div>
                      {steps.map((st, index) => (
                        <React.Fragment key={index}>
                          <div className="ui-grid-16-4">
                            <span className="ui-eyebrow-muted-6">{st.k}</span>
                            <span>{st.v}</span>
                          </div>
                        </React.Fragment>
                      ))}
                      <>
                        <div className="ui-row-wrap-10">
                          <Link
                            href={"/it-solutions/contact"}
                            className="ui-button-primary-interactive-2"
                          >
                            {"Send to an architect →"}
                          </Link>
                          <button
                            onClick={reset}
                            className="ui-button-light-3"
                            type="button"
                          >
                            {"Start over"}
                          </button>
                        </div>
                      </>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Government */}

      <section id={"gov"} className="ui-container-grid-56">
        <div>
          <div className="ui-eyebrow-blue">{"03 — FOR GOVERNMENT BUYERS"}</div>
          <h2 className="ui-section-title-10">
            {"Easy to find. Easy to vet. Easy to buy."}
          </h2>
          <p className="ui-body-copy-muted-18-5">
            {
              "Everything a contracting officer or program manager needs on one screen, with no sales call required."
            }
          </p>
          <div className="ui-row-wrap-12-3">
            <a
              className="ui-button-primary-interactive-4"
              aria-disabled={"true"}
              title={"Destination not supplied in original design"}
            >
              {"Download capability statement"}
            </a>
            <a
              className="ui-button-light-interactive-3"
              aria-disabled={"true"}
              title={"Destination not supplied in original design"}
            >
              {"Verify on SAM.gov ↗"}
            </a>
          </div>
        </div>
        <div className="ui-grid-adaptive-14">
          {govCards.map((g, index) => (
            <React.Fragment key={index}>
              <div className="ui-stack-10" data-tone={g.c}>
                <span className="ui-eyebrow-muted-7">{g.k}</span>
                <span className="ui-label-5">{g.v}</span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>

      <WorkSection home />
      {/* Process */}

      <section id={"process"} className="ui-container-56">
        <div className="ui-eyebrow-blue">{"05 — HOW WE DELIVER"}</div>
        <h2 className="ui-section-title-13">
          {"A delivery model built for oversight."}
        </h2>
        <div className="ui-grid-adaptive-18">
          {phases.map((p, index) => (
            <React.Fragment key={index}>
              <div className="ui-stack-12-4">
                <div className="ui-row-between">
                  <span className="ui-decoration-dark-44" data-tone={p.c}>
                    {p.n}
                  </span>
                  <span className="ui-eyebrow-muted-8">{p.time}</span>
                </div>
                <div className="ui-body-copy-2">{p.title}</div>
                <div className="ui-body-copy-muted-15-5-4">{p.body}</div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* Contact */}

      <div>
        <section id={"contact"} className="ui-section-2">
          <div className="ui-container-grid-3">
            <div className="ui-block-dark">
              <img
                src={"/assets/mf-icon.png"}
                alt={""}
                className="ui-brand-icon"
                onError={(e) =>
                  e.currentTarget.classList.add("asset-unavailable")
                }
              />
              <h2 className="ui-section-title-11">
                {"Have an RFP, an RFI, or a hard problem?"}
              </h2>
              <p className="ui-body-copy-muted-18-4">
                {"A solutions architect replies within one business day."}
              </p>
              <div className="ui-grid-10">
                <span>{"+1 (925) 205 8356"}</span>
                <span>{"San Ramon, CA · Tempe, AZ · Mumbai"}</span>
              </div>
            </div>
            <div className="ui-grid-16-5">
              {!sent && (
                <>
                  <form onSubmit={handleSubmit} className="ui-grid-16-6">
                    <div className="ui-row-wrap-8">
                      {intentOptions.map((label) => {
                        const selected = intents.includes(label);
                        return (
                          <button
                            key={label}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => toggleIntent(label)}
                            disabled={submitting}
                            className="ui-button-outline-interactive"
                            data-selected={selected}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                    <div className="ui-grid-adaptive-12">
                      <input
                        name="name"
                        required
                        maxLength={120}
                        autoComplete="name"
                        aria-label="Name"
                        placeholder={"Name"}
                        className="ui-input-2"
                      />
                      <input
                        name="company"
                        maxLength={200}
                        autoComplete="organization"
                        aria-label="Agency / Company"
                        placeholder={"Agency / Company"}
                        className="ui-input-2"
                      />
                    </div>
                    <input
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      aria-label="Work email (.gov welcome)"
                      placeholder={"Work email (.gov welcome)"}
                      className="ui-input-3"
                    />
                    <textarea
                      name="anything"
                      aria-label="Project requirements"
                      required
                      maxLength={5000}
                      rows={3}
                      placeholder={
                        "What are you trying to build, fix or secure?"
                      }
                      className="ui-textarea"
                    ></textarea>
                    {formError && (
                      <p role="alert" className="ui-body-copy-4">
                        {formError}
                      </p>
                    )}
                    <button
                      disabled={submitting}
                      className="ui-button-primary-interactive-3"
                      type="submit"
                    >
                      {submitting
                        ? "Sending..."
                        : "Request a technical briefing →"}
                    </button>
                  </form>
                </>
              )}
              {sent && (
                <>
                  <div className="ui-grid-14">
                    <span className="ui-label-dark-24">{"✓"}</span>
                    <div className="ui-body-copy-5">
                      {"Thank you! Your request has been submitted."}
                    </div>
                    <div className="ui-body-copy-muted-16-2">
                      {"Our solutions team will get back to you soon."}
                    </div>
                    <button
                      onClick={resetForm}
                      className="ui-button-light-4"
                      type="button"
                    >
                      {"Send another"}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
