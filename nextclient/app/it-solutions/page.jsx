"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import WorkSection from "../../components/it-solutions/WorkSection";

// All static home sections live here. Only the portfolio uses shared data.

const bars = [
  {
    h: 30,
    c: "#0D5BD7",
    d: "1.60",
  },
  {
    h: 67,
    c: "#00BFA6",
    d: "1.95",
  },
  {
    h: 39,
    c: "#FFC400",
    d: "2.30",
  },
  {
    h: 76,
    c: "#FF5A4D",
    d: "2.65",
  },
  {
    h: 48,
    c: "#0D5BD7",
    d: "3.00",
  },
  {
    h: 85,
    c: "#00BFA6",
    d: "1.60",
  },
  {
    h: 57,
    c: "#FFC400",
    d: "1.95",
  },
  {
    h: 94,
    c: "#FF5A4D",
    d: "2.30",
  },
  {
    h: 66,
    c: "#0D5BD7",
    d: "2.65",
  },
  {
    h: 38,
    c: "#00BFA6",
    d: "3.00",
  },
  {
    h: 75,
    c: "#FFC400",
    d: "1.60",
  },
  {
    h: 47,
    c: "#FF5A4D",
    d: "1.95",
  },
  {
    h: 84,
    c: "#0D5BD7",
    d: "2.30",
  },
  {
    h: 56,
    c: "#00BFA6",
    d: "2.65",
  },
  {
    h: 93,
    c: "#FFC400",
    d: "3.00",
  },
  {
    h: 65,
    c: "#FF5A4D",
    d: "1.60",
  },
  {
    h: 37,
    c: "#0D5BD7",
    d: "1.95",
  },
  {
    h: 74,
    c: "#00BFA6",
    d: "2.30",
  },
];
const marquee = [
  {
    t: "AWS",
    c: "#0D5BD7",
  },
  {
    t: "Microsoft Azure",
    c: "#00BFA6",
  },
  {
    t: "Google Cloud",
    c: "#FFC400",
  },
  {
    t: "Salesforce",
    c: "#FF5A4D",
  },
  {
    t: "React",
    c: "#0D5BD7",
  },
  {
    t: "Kotlin",
    c: "#00BFA6",
  },
  {
    t: "Swift",
    c: "#FFC400",
  },
  {
    t: "Terraform",
    c: "#FF5A4D",
  },
  {
    t: "Kubernetes",
    c: "#0D5BD7",
  },
  {
    t: "PostgreSQL",
    c: "#00BFA6",
  },
  {
    t: "AWS",
    c: "#0D5BD7",
  },
  {
    t: "Microsoft Azure",
    c: "#00BFA6",
  },
  {
    t: "Google Cloud",
    c: "#FFC400",
  },
  {
    t: "Salesforce",
    c: "#FF5A4D",
  },
  {
    t: "React",
    c: "#0D5BD7",
  },
  {
    t: "Kotlin",
    c: "#00BFA6",
  },
  {
    t: "Swift",
    c: "#FFC400",
  },
  {
    t: "Terraform",
    c: "#FF5A4D",
  },
  {
    t: "Kubernetes",
    c: "#0D5BD7",
  },
  {
    t: "PostgreSQL",
    c: "#00BFA6",
  },
];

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

const phases = [
  {
    n: "01",
    c: "#0D5BD7",
    time: "WEEK 1–4",
    title: "Discover",
    body: "Requirements, risks and a delivery plan with clear milestones.",
  },
  {
    n: "02",
    c: "#00BFA6",
    time: "SPRINTS",
    title: "Build",
    body: "Two-week sprints with demos and transparent reporting.",
  },
  {
    n: "03",
    c: "#FFC400",
    time: "PRE-LAUNCH",
    title: "Secure & Test",
    body: "Security, accessibility and performance testing.",
  },
  {
    n: "04",
    c: "#FF5A4D",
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
  const steps = (plan?.steps || []).map(([k, v]) => ({ k, v }));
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
          headers: { "Content-Type": "application/json" },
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

      <section style={{ position: "relative", overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: "0",
            backgroundImage:
              "linear-gradient(#E3E8F2 1px,transparent 1px),linear-gradient(90deg,#E3E8F2 1px,transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse at 80% 30%,#000 10%,transparent 65%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 80% 30%,#000 10%,transparent 65%)",
          }}
        ></div>
        <div
          style={{
            position: "relative",
            maxWidth: "1320px",
            margin: "0 auto",
            padding:
              "clamp(56px,9vw,80px) clamp(18px,4vw,32px) clamp(56px,9vw,88px)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,500px),1fr))",
            gap: "56px",
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                gap: "10px",
                alignItems: "center",
                padding: "8px 14px 8px 8px",
                background: "#fff",
                border: "1px solid #E1E7F3",
                borderRadius: "999px",
                font: "500 13.5px 'Outfit'",
                color: "#2A3445",
                boxShadow: "0 4px 14px rgba(11,18,32,.05)",
              }}
            >
              <span
                style={{
                  padding: "4px 9px",
                  borderRadius: "999px",
                  background: "#0B1220",
                  color: "#fff",
                  font: "600 11.5px 'IBM Plex Mono'",
                }}
              >
                {"NEW"}
              </span>
              {"Quick project scoping for agencies & enterprises"}
            </div>
            <h1
              style={{
                font: "800 clamp(46px,5.8vw,86px)/1 'Outfit'",
                letterSpacing: "-.04em",
                margin: "26px 0 0",
                textWrap: "balance",
              }}
            >
              {"Technology that performs, protects and "}
              <span style={{ color: "#0D5BD7" }}>{"scales"}</span>
              {"."}
            </h1>
            <p
              style={{
                fontSize: "19px",
                lineHeight: "1.6",
                color: "#4A5565",
                maxWidth: "560px",
                margin: "24px 0 0",
                textWrap: "pretty",
              }}
            >
              {
                "Mind Frame IT Solutions builds secure web, mobile, cloud and enterprise systems for government agencies and growing businesses, backed by 16 years of delivery."
              }
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                marginTop: "36px",
              }}
            >
              <Link
                href={"/it-solutions/ai-scope"}
                style={{
                  padding: "17px 24px",
                  background: "#0D5BD7",
                  color: "#fff",
                  borderRadius: "12px",
                  fontWeight: "600",
                  fontSize: "16.5px",
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                  boxShadow: "0 14px 30px rgba(13,91,215,.35)",
                }}
                onMouseEnter={(e) =>
                  Object.assign(e.currentTarget.style, {
                    background: "#0A4BB5",
                    color: "#fff",
                  })
                }
                onMouseLeave={(e) => {
                  const base = {
                    padding: "17px 24px",
                    background: "#0D5BD7",
                    color: "#fff",
                    borderRadius: "12px",
                    fontWeight: "600",
                    fontSize: "16.5px",
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    boxShadow: "0 14px 30px rgba(13,91,215,.35)",
                  };
                  Object.keys({ background: "#0A4BB5", color: "#fff" }).forEach(
                    (k) => {
                      e.currentTarget.style[k] = base[k] ?? "";
                    },
                  );
                }}
              >
                {"Scope my project "}
                <span>{"✦"}</span>
              </Link>
              <Link
                href={"/it-solutions/government"}
                style={{
                  padding: "17px 22px",
                  background: "#fff",
                  border: "1.5px solid #D5DDEC",
                  color: "#0B1220",
                  borderRadius: "12px",
                  fontWeight: "600",
                  fontSize: "16.5px",
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                }}
                onMouseEnter={(e) =>
                  Object.assign(e.currentTarget.style, {
                    borderColor: "#0D5BD7",
                    color: "#0D5BD7",
                  })
                }
                onMouseLeave={(e) => {
                  const base = {
                    padding: "17px 22px",
                    background: "#fff",
                    border: "1.5px solid #D5DDEC",
                    color: "#0B1220",
                    borderRadius: "12px",
                    fontWeight: "600",
                    fontSize: "16.5px",
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                  };
                  Object.keys({
                    borderColor: "#0D5BD7",
                    color: "#0D5BD7",
                  }).forEach((k) => {
                    e.currentTarget.style[k] = base[k] ?? "";
                  });
                }}
              >
                <span
                  style={{
                    font: "500 11px 'IBM Plex Mono'",
                    padding: "3px 6px",
                    borderRadius: "4px",
                    background: "#EEF3FF",
                    color: "#0D5BD7",
                  }}
                >
                  {"PDF"}
                </span>
                {"Capability statement"}
              </Link>
            </div>
          </div>
          <div
            className="it-hero-bento"
            style={{ display: "grid", gridAutoRows: "118px", gap: "14px" }}
          >
            <div
              className="it-hero-big"
              style={{
                gridRow: "span 2",
                background: "#0B1220",
                borderRadius: "14px",
                padding: "22px",
                color: "#fff",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                boxShadow: "0 30px 60px rgba(11,18,32,.25)",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  font: "500 12px 'IBM Plex Mono'",
                  color: "rgba(255,255,255,.6)",
                }}
              >
                <span
                  style={{ display: "flex", gap: "8px", alignItems: "center" }}
                >
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: "#00BFA6",
                      boxShadow: "0 0 8px #00BFA6",
                      animation: "itBlink 1.6s infinite",
                    }}
                  ></span>
                  {"LIVE · CITIZEN PORTAL"}
                </span>
                <span>{"us-gov-west"}</span>
              </div>
              <div style={{ display: "flex", gap: "22px", flexWrap: "wrap" }}>
                <div>
                  <div style={{ font: "700 34px/1 'Outfit'" }}>
                    {"99.98"}
                    <span
                      style={{
                        fontSize: "18px",
                        color: "rgba(255,255,255,.6)",
                      }}
                    >
                      {"%"}
                    </span>
                  </div>
                  <div
                    style={{
                      font: "500 11px 'IBM Plex Mono'",
                      color: "rgba(255,255,255,.5)",
                      marginTop: "6px",
                    }}
                  >
                    {"UPTIME"}
                  </div>
                </div>
                <div>
                  <div
                    style={{ font: "700 34px/1 'Outfit'", color: "#FFC400" }}
                  >
                    {"0.8"}
                    <span style={{ fontSize: "18px" }}>{"s"}</span>
                  </div>
                  <div
                    style={{
                      font: "500 11px 'IBM Plex Mono'",
                      color: "rgba(255,255,255,.5)",
                      marginTop: "6px",
                    }}
                  >
                    {"AVG LOAD"}
                  </div>
                </div>
                <div>
                  <div
                    style={{ font: "700 34px/1 'Outfit'", color: "#00BFA6" }}
                  >
                    {"AA"}
                  </div>
                  <div
                    style={{
                      font: "500 11px 'IBM Plex Mono'",
                      color: "rgba(255,255,255,.5)",
                      marginTop: "6px",
                    }}
                  >
                    {"WCAG 2.2"}
                  </div>
                </div>
              </div>
              <div
                style={{
                  flex: "1",
                  display: "flex",
                  alignItems: "flex-end",
                  gap: "6px",
                  marginBottom: "18px",
                }}
              >
                {bars.map((b, index) => (
                  <React.Fragment key={index}>
                    <span
                      style={{
                        flex: "1",
                        height: `${b.h}%`,
                        borderRadius: "4px 4px 0 0",
                        background: b.c,
                        transformOrigin: "bottom",
                        animation: `itBar ${b.d}s ease-in-out infinite`,
                      }}
                    ></span>
                  </React.Fragment>
                ))}
              </div>
              <span
                style={{
                  position: "absolute",
                  right: "16px",
                  bottom: "12px",
                  font: "500 10.5px 'IBM Plex Mono'",
                  color: "rgba(255,255,255,.35)",
                }}
              >
                {"Illustrative dashboard"}
              </span>
            </div>
            <div
              className="it-hero-small"
              style={{
                gridRow: "span 1",
                background: "#fff",
                border: "1px solid #E1E7F3",
                borderTop: "4px solid #00BFA6",
                borderRadius: "14px",
                padding: "18px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                color: "#0B1220",
              }}
            >
              <span
                style={{
                  font: "500 11px 'IBM Plex Mono'",
                  letterSpacing: ".06em",
                  color: "#5B6675",
                }}
              >
                {"SECURITY"}
              </span>
              <span style={{ font: "700 22px/1.1 'Outfit'" }}>
                {"Zero-trust by default"}
              </span>
            </div>
            <div
              className="it-hero-small"
              style={{
                gridRow: "span 1",
                background: "#fff",
                border: "1px solid #E1E7F3",
                borderTop: "4px solid #0D5BD7",
                borderRadius: "14px",
                padding: "18px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                color: "#0B1220",
              }}
            >
              <span
                style={{
                  font: "500 11px 'IBM Plex Mono'",
                  letterSpacing: ".06em",
                  color: "#5B6675",
                }}
              >
                {"CLOUD"}
              </span>
              <span style={{ font: "700 22px/1.1 'Outfit'" }}>
                {"AWS · Azure · GCP"}
              </span>
            </div>
            <div
              className="it-hero-mid"
              style={{
                gridRow: "span 1",
                background: "#0D5BD7",
                borderRadius: "14px",
                padding: "18px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                color: "#fff",
              }}
            >
              <span
                style={{
                  font: "500 11px 'IBM Plex Mono'",
                  letterSpacing: ".06em",
                  color: "rgba(255,255,255,.75)",
                }}
              >
                {"DELIVERY"}
              </span>
              <span style={{ font: "700 22px/1.1 'Outfit'" }}>
                {"810 projects since 2010"}
              </span>
            </div>
            <div
              className="it-hero-mid"
              style={{
                gridRow: "span 1",
                background: "#fff",
                border: "1px solid #E1E7F3",
                borderRadius: "14px",
                padding: "16px 18px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                font: "500 12.5px/1.6 'IBM Plex Mono'",
                color: "#2A3445",
              }}
            >
              <span>
                <span style={{ color: "#0D5BD7" }}>{"$"}</span>
                {" mf deploy --env=prod --secure"}
              </span>
              <span>
                <span style={{ color: "#00BFA6" }}>{"✓"}</span>
                {" 214 tests · "}
                <span style={{ color: "#00BFA6" }}>{"✓"}</span>
                {" scan clean · "}
                <span style={{ color: "#0D5BD7" }}>{"live"}</span>
                <span style={{ animation: "itBlink 1s steps(1) infinite" }}>
                  {"_"}
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{
          background: "#fff",
          borderTop: "1px solid #E5E9F2",
          borderBottom: "1px solid #E5E9F2",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "max-content",
            animation: "itMarq 40s linear infinite",
          }}
        >
          {marquee.map((m, index) => (
            <React.Fragment key={index}>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "22px 26px",
                  font: "600 17px 'Outfit'",
                  color: "#2A3445",
                  whiteSpace: "nowrap",
                }}
              >
                <span
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "3px",
                    background: m.c,
                  }}
                ></span>
                {m.t}
              </span>
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* Services */}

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

      {/* AIScope */}

      <div>
        <section id={"ai"} style={{ padding: "0 clamp(18px,4vw,32px)" }}>
          <div
            style={{
              maxWidth: "1320px",
              margin: "0 auto",
              background: "#0B1220",
              borderRadius: "18px",
              color: "#fff",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: "0",
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px)",
                backgroundSize: "44px 44px",
              }}
            ></div>
            <div
              style={{
                position: "absolute",
                left: "0",
                right: "0",
                bottom: "0",
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                height: "5px",
              }}
            >
              <span style={{ background: "#0D5BD7" }}></span>
              <span style={{ background: "#FF5A4D" }}></span>
              <span style={{ background: "#FFC400" }}></span>
              <span style={{ background: "#00BFA6" }}></span>
            </div>
            <div
              style={{
                position: "relative",
                padding:
                  "clamp(clamp(18px,4vw,32px),6vw,72px) clamp(22px,5vw,56px)",
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(min(100%,440px),1fr))",
                gap: "48px",
                alignItems: "center",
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
                  {"02 — QUICK SCOPE ✦"}
                </div>
                <h2
                  style={{
                    font: "800 clamp(34px,3.8vw,54px)/1.05 'Outfit'",
                    letterSpacing: "-.035em",
                    margin: "14px 0 18px",
                    textWrap: "balance",
                  }}
                >
                  {"Describe the mission. Get a draft scope in seconds."}
                </h2>
                <p
                  style={{
                    fontSize: "18px",
                    lineHeight: "1.6",
                    color: "rgba(255,255,255,.88)",
                    margin: "0",
                    maxWidth: "480px",
                  }}
                >
                  {
                    "Our template-based planner turns a plain-English need into an approach, team, timeline and compliance checklist. A solutions architect then reviews it with you."
                  }
                </p>
              </div>
              <div
                style={{
                  background: "#fff",
                  color: "#0B1220",
                  borderRadius: "14px",
                  padding: "22px",
                  boxShadow: "0 40px 80px rgba(0,0,0,.35)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    background: "#F5F7FC",
                    border: "1.5px solid #E1E7F3",
                    borderRadius: "14px",
                    padding: "6px 6px 6px 16px",
                    alignItems: "center",
                  }}
                >
                  <input
                    value={query}
                    onChange={onInput}
                    onKeyDown={onKey}
                    placeholder={"e.g. Move our licensing system to the cloud"}
                    style={{
                      flex: "1",
                      minWidth: "0",
                      background: "transparent",
                      border: "0",
                      outline: "0",
                      font: "400 16px 'Outfit'",
                      padding: "10px 0",
                      color: "#0B1220",
                    }}
                  />
                  <button
                    onClick={run}
                    style={{
                      border: "0",
                      background: "#0D5BD7",
                      color: "#fff",
                      font: "600 15px 'Outfit'",
                      padding: "13px 18px",
                      borderRadius: "10px",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) =>
                      Object.assign(e.currentTarget.style, {
                        background: "#0A4BB5",
                      })
                    }
                    onMouseLeave={(e) => {
                      const base = {
                        border: "0",
                        background: "#0D5BD7",
                        color: "#fff",
                        font: "600 15px 'Outfit'",
                        padding: "13px 18px",
                        borderRadius: "10px",
                        cursor: "pointer",
                      };
                      Object.keys({ background: "#0A4BB5" }).forEach((k) => {
                        e.currentTarget.style[k] = base[k] ?? "";
                      });
                    }}
                    type="button"
                  >
                    {"Generate ✦"}
                  </button>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginTop: "12px",
                  }}
                >
                  {samples.map((s, index) => (
                    <React.Fragment key={index}>
                      <button
                        onClick={s.pick}
                        style={{
                          border: "1px solid #E1E7F3",
                          background: "#fff",
                          color: "#2A3445",
                          font: "500 13px 'Outfit'",
                          padding: "7px 12px",
                          borderRadius: "999px",
                          cursor: "pointer",
                        }}
                        onMouseEnter={(e) =>
                          Object.assign(e.currentTarget.style, {
                            borderColor: "#0D5BD7",
                            color: "#0D5BD7",
                          })
                        }
                        onMouseLeave={(e) => {
                          const base = {
                            border: "1px solid #E1E7F3",
                            background: "#fff",
                            color: "#2A3445",
                            font: "500 13px 'Outfit'",
                            padding: "7px 12px",
                            borderRadius: "999px",
                            cursor: "pointer",
                          };
                          Object.keys({
                            borderColor: "#0D5BD7",
                            color: "#0D5BD7",
                          }).forEach((k) => {
                            e.currentTarget.style[k] = base[k] ?? "";
                          });
                        }}
                        type="button"
                      >
                        {s.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <div
                  style={{
                    marginTop: "16px",
                    minHeight: "250px",
                    borderRadius: "16px",
                    background: "#F5F7FC",
                    padding: "18px",
                  }}
                >
                  {isIdle && (
                    <>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "110px 1fr",
                          gap: "16px",
                          font: "500 12px 'IBM Plex Mono'",
                          color: "#8A93A0",
                        }}
                      >
                        <span>{"APPROACH"}</span>
                        <span
                          style={{
                            height: "10px",
                            marginTop: "4px",
                            borderRadius: "4px",
                            background: "#E1E7F3",
                          }}
                        ></span>
                        <span>{"TEAM"}</span>
                        <span
                          style={{
                            height: "10px",
                            marginTop: "4px",
                            width: "70%",
                            borderRadius: "4px",
                            background: "#E1E7F3",
                          }}
                        ></span>
                        <span>{"TIMELINE"}</span>
                        <span
                          style={{
                            height: "10px",
                            marginTop: "4px",
                            width: "50%",
                            borderRadius: "4px",
                            background: "#E1E7F3",
                          }}
                        ></span>
                        <span>{"COMPLIANCE"}</span>
                        <span
                          style={{
                            height: "10px",
                            marginTop: "4px",
                            width: "80%",
                            borderRadius: "4px",
                            background: "#E1E7F3",
                          }}
                        ></span>
                        <span>{"VEHICLE"}</span>
                        <span
                          style={{
                            height: "10px",
                            marginTop: "4px",
                            width: "40%",
                            borderRadius: "4px",
                            background: "#E1E7F3",
                          }}
                        ></span>
                      </div>
                    </>
                  )}

                  {isDone && (
                    <>
                      <div
                        style={{
                          font: "500 11.5px 'IBM Plex Mono'",
                          letterSpacing: ".06em",
                          color: "#FF5A4D",
                        }}
                      >
                        {"DRAFT SCOPE"}
                      </div>
                      <div
                        style={{
                          font: "700 20px/1.25 'Outfit'",
                          margin: "6px 0 10px",
                        }}
                      >
                        {planTitle}
                      </div>
                      {steps.map((st, index) => (
                        <React.Fragment key={index}>
                          <div
                            style={{
                              display: "grid",
                              gridTemplateColumns: "110px 1fr",
                              gap: "16px",
                              padding: "9px 0",
                              borderTop: "1px solid #E1E7F3",
                              fontSize: "14.5px",
                              lineHeight: "1.45",
                              animation: "itIn .3s ease both",
                            }}
                          >
                            <span
                              style={{
                                font: "500 11.5px/1.7 'IBM Plex Mono'",
                                color: "#5B6675",
                              }}
                            >
                              {st.k}
                            </span>
                            <span>{st.v}</span>
                          </div>
                        </React.Fragment>
                      ))}
                      <>
                        <div
                          style={{
                            display: "flex",
                            gap: "10px",
                            marginTop: "12px",
                            flexWrap: "wrap",
                          }}
                        >
                          <Link
                            href={"/it-solutions/contact"}
                            style={{
                              padding: "11px 16px",
                              background: "#0D5BD7",
                              color: "#fff",
                              borderRadius: "10px",
                              fontWeight: "600",
                              fontSize: "14px",
                            }}
                            onMouseEnter={(e) =>
                              Object.assign(e.currentTarget.style, {
                                background: "#0A4BB5",
                                color: "#fff",
                              })
                            }
                            onMouseLeave={(e) => {
                              const base = {
                                padding: "11px 16px",
                                background: "#0D5BD7",
                                color: "#fff",
                                borderRadius: "10px",
                                fontWeight: "600",
                                fontSize: "14px",
                              };
                              Object.keys({
                                background: "#0A4BB5",
                                color: "#fff",
                              }).forEach((k) => {
                                e.currentTarget.style[k] = base[k] ?? "";
                              });
                            }}
                          >
                            {"Send to an architect →"}
                          </Link>
                          <button
                            onClick={reset}
                            style={{
                              padding: "11px 16px",
                              background: "#fff",
                              border: "1px solid #D5DDEC",
                              borderRadius: "10px",
                              font: "600 14px 'Outfit'",
                              cursor: "pointer",
                            }}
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

      <WorkSection home />
      {/* Process */}

      <section
        id={"process"}
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          padding: "clamp(56px,9vw,110px) clamp(18px,4vw,32px)",
          width: "100%",
        }}
      >
        <div
          style={{
            font: "500 12.5px 'IBM Plex Mono'",
            letterSpacing: ".08em",
            color: "#0D5BD7",
          }}
        >
          {"05 — HOW WE DELIVER"}
        </div>
        <h2
          style={{
            font: "800 clamp(34px,3.8vw,54px)/1.05 'Outfit'",
            letterSpacing: "-.035em",
            margin: "14px 0 44px",
            maxWidth: "760px",
            textWrap: "balance",
          }}
        >
          {"A delivery model built for oversight."}
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,250px),1fr))",
            gap: "18px",
          }}
        >
          {phases.map((p, index) => (
            <React.Fragment key={index}>
              <div
                style={{
                  background: "#fff",
                  border: "1px solid #E1E7F3",
                  borderRadius: "14px",
                  padding: "26px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: "#0B1220",
                      color: "#fff",
                      boxShadow: `inset 0 -4px 0 ${p.c}`,
                      display: "grid",
                      placeItems: "center",
                      font: "700 16px 'IBM Plex Mono'",
                    }}
                  >
                    {p.n}
                  </span>
                  <span
                    style={{
                      font: "500 11.5px 'IBM Plex Mono'",
                      color: "#5B6675",
                    }}
                  >
                    {p.time}
                  </span>
                </div>
                <div style={{ font: "700 21px 'Outfit'" }}>{p.title}</div>
                <div
                  style={{
                    fontSize: "15.5px",
                    lineHeight: "1.55",
                    color: "#4A5565",
                  }}
                >
                  {p.body}
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* Contact */}

      <div>
        <section
          id={"contact"}
          style={{ padding: "0 clamp(18px,4vw,32px) clamp(56px,9vw,100px)" }}
        >
          <div
            style={{
              maxWidth: "1320px",
              margin: "0 auto",
              background: "#fff",
              border: "1px solid #E1E7F3",
              borderRadius: "18px",
              overflow: "hidden",
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(min(100%,440px),1fr))",
            }}
          >
            <div
              style={{
                background: "#0B1220",
                color: "#fff",
                padding: "clamp(28px,5vw,56px)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <img
                src={"/assets/mf-icon.png"}
                alt={""}
                style={{
                  position: "absolute",
                  right: "-60px",
                  bottom: "-60px",
                  width: "320px",
                  opacity: ".16",
                }}
                onError={(e) => {
                  e.currentTarget.style.visibility = "hidden";
                }}
              />
              <h2
                style={{
                  position: "relative",
                  font: "800 clamp(34px,3.6vw,52px)/1.05 'Outfit'",
                  letterSpacing: "-.035em",
                  margin: "0",
                  textWrap: "balance",
                }}
              >
                {"Have an RFP, an RFI, or a hard problem?"}
              </h2>
              <p
                style={{
                  position: "relative",
                  fontSize: "18px",
                  lineHeight: "1.6",
                  color: "rgba(255,255,255,.75)",
                  margin: "18px 0 28px",
                  maxWidth: "420px",
                }}
              >
                {"A solutions architect replies within one business day."}
              </p>
              <div
                style={{
                  position: "relative",
                  display: "grid",
                  gap: "10px",
                  font: "500 14px 'IBM Plex Mono'",
                  color: "rgba(255,255,255,.8)",
                }}
              >
                <span>{"+1 (925) 205 8356"}</span>
                <span>{"San Ramon, CA · Tempe, AZ · Mumbai"}</span>
              </div>
            </div>
            <div
              style={{
                padding: "clamp(24px,4vw,44px)",
                display: "grid",
                gap: "16px",
                alignContent: "start",
              }}
            >
              {!sent && (
                <>
                  <form
                    onSubmit={handleSubmit}
                    style={{ display: "grid", gap: "16px" }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "8px",
                      }}
                    >
                      {intentOptions.map((label) => {
                        const selected = intents.includes(label);
                        return (
                          <button
                            key={label}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => toggleIntent(label)}
                            disabled={submitting}
                            style={{
                              padding: "10px 15px",
                              borderRadius: "999px",
                              font: "600 14px 'Outfit'",
                              cursor: "pointer",
                              border: `1.5px solid ${selected ? "#0D5BD7" : "#E1E7F3"}`,
                              background: selected ? "#0D5BD7" : "#F5F7FC",
                              color: selected ? "#fff" : "#0B1220",
                            }}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(auto-fit,minmax(min(100%,180px),1fr))",
                        gap: "12px",
                      }}
                    >
                      <input
                        name="name"
                        required
                        maxLength={120}
                        autoComplete="name"
                        aria-label="Name"
                        placeholder={"Name"}
                        style={{
                          padding: "15px",
                          border: "1.5px solid #E1E7F3",
                          borderRadius: "12px",
                          font: "400 15.5px 'Outfit'",
                          background: "#F5F7FC",
                          minWidth: "0",
                        }}
                      />
                      <input
                        name="company"
                        maxLength={200}
                        autoComplete="organization"
                        aria-label="Agency / Company"
                        placeholder={"Agency / Company"}
                        style={{
                          padding: "15px",
                          border: "1.5px solid #E1E7F3",
                          borderRadius: "12px",
                          font: "400 15.5px 'Outfit'",
                          background: "#F5F7FC",
                          minWidth: "0",
                        }}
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
                      style={{
                        padding: "15px",
                        border: "1.5px solid #E1E7F3",
                        borderRadius: "12px",
                        font: "400 15.5px 'Outfit'",
                        background: "#F5F7FC",
                      }}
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
                      style={{
                        padding: "15px",
                        border: "1.5px solid #E1E7F3",
                        borderRadius: "12px",
                        font: "400 15.5px/1.5 'Outfit'",
                        background: "#F5F7FC",
                        resize: "vertical",
                      }}
                    ></textarea>
                    {formError && (
                      <p role="alert" style={{ color: "#B42318", margin: 0 }}>
                        {formError}
                      </p>
                    )}
                    <button
                      disabled={submitting}
                      style={{
                        padding: "17px",
                        background: "#0D5BD7",
                        color: "#fff",
                        border: "0",
                        borderRadius: "12px",
                        font: "600 16.5px 'Outfit'",
                        cursor: "pointer",
                        boxShadow: "0 12px 26px rgba(13,91,215,.3)",
                      }}
                      onMouseEnter={(e) =>
                        Object.assign(e.currentTarget.style, {
                          background: "#0A4BB5",
                        })
                      }
                      onMouseLeave={(e) => {
                        const base = {
                          padding: "17px",
                          background: "#0D5BD7",
                          color: "#fff",
                          border: "0",
                          borderRadius: "12px",
                          font: "600 16.5px 'Outfit'",
                          cursor: "pointer",
                          boxShadow: "0 12px 26px rgba(13,91,215,.3)",
                        };
                        Object.keys({ background: "#0A4BB5" }).forEach((k) => {
                          e.currentTarget.style[k] = base[k] ?? "";
                        });
                      }}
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
                  <div
                    style={{
                      display: "grid",
                      gap: "14px",
                      padding: "30px 0",
                      animation: "itIn .4s ease both",
                    }}
                  >
                    <span
                      style={{
                        width: "54px",
                        height: "54px",
                        borderRadius: "16px",
                        background: "#00BFA6",
                        display: "grid",
                        placeItems: "center",
                        fontSize: "24px",
                        color: "#0B1220",
                      }}
                    >
                      {"✓"}
                    </span>
                    <div style={{ font: "700 28px 'Outfit'" }}>
                      {"Thank you! Your request has been submitted."}
                    </div>
                    <div style={{ fontSize: "16px", color: "#4A5565" }}>
                      {"Our solutions team will get back to you soon."}
                    </div>
                    <button
                      onClick={resetForm}
                      style={{
                        justifySelf: "start",
                        padding: "11px 16px",
                        border: "1.5px solid #D5DDEC",
                        background: "#fff",
                        borderRadius: "10px",
                        font: "600 14px 'Outfit'",
                        cursor: "pointer",
                      }}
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
