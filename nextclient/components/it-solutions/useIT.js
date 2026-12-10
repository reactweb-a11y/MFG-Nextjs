"use client";

import { useState, useEffect, useCallback } from "react";

const PLANS = {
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
      [
        "APPROACH",
        "Research-led design, cross-platform build, phased release",
      ],
      [
        "TEAM",
        "Product designer, 2 mobile engineers, QA, accessibility lead",
      ],
      ["TIMELINE", "Design 5 wks → build 14 wks → pilot"],
      ["COMPLIANCE", "Section 508, privacy-by-design, pen-tested"],
      ["VEHICLE", "Direct award or GSA MAS"],
    ],
  },
};

const initialState = (props = {}) => ({
  w: 1024,
  menuOpen: false,
  tab: "All",
  query: "",
  phase: "idle",
  plan: null,
  shown: 0,
  tick: 0,
  intent: 0,
  sent: false,
});

export default function useIT(
  props = {},
  { responsive = false, planner = false } = {}
) {
  const [st, setState] = useState(() => initialState(props));

  const updateState = useCallback(
    (update) =>
      setState((previous) => {
        const patch =
          typeof update === "function"
            ? update(previous)
            : update;

        return patch == null
          ? previous
          : { ...previous, ...patch };
      }),
    []
  );

  useEffect(() => {
    if (!responsive) return;

    const onResize = () =>
      updateState({ w: window.innerWidth });

    onResize();

    window.addEventListener("resize", onResize);

    return () =>
      window.removeEventListener("resize", onResize);
  }, [responsive, updateState]);

  useEffect(() => {
    if (
      !planner ||
      !st.plan ||
      st.phase === "idle" ||
      (st.phase === "done" &&
        st.shown >= st.plan.steps.length)
    )
      return;

    const timer = setTimeout(() => {
      updateState((previous) => {
        if (previous.phase === "thinking") {
          return previous.tick > 5
            ? { phase: "done", tick: 0 }
            : { tick: previous.tick + 1 };
        }

        if (
          previous.phase === "done" &&
          previous.plan &&
          previous.shown < previous.plan.steps.length
        ) {
          return { shown: previous.shown + 1 };
        }

        return null;
      });
    }, 240);

    return () => clearTimeout(timer);
  }, [
    planner,
    st.phase,
    st.plan,
    st.tick,
    st.shown,
    st.runId,
    updateState,
  ]);

  return buildValues(props, st, updateState);
}

export function getITValues(props = {}) {
  return buildValues(props, initialState(props), () => {});
}

function buildValues(props, st, updateState) {
  const run = (q) => {
    const query = typeof q === "string" ? q : st.query;

    if (!query.trim()) return;

    const s = query.toLowerCase();

    const plan = /app|mobile|citizen/.test(s)
      ? PLANS.app
      : /cloud|cyber|secur|migrat/.test(s)
      ? PLANS.sec
      : PLANS.mod;

    updateState((previous) => ({
      query,
      phase: "thinking",
      plan,
      shown: 0,
      tick: 0,
      runId: (previous.runId || 0) + 1,
    }));
  };

  const B = "#0D5BD7",
    C = "#FF5A4D",
    Y = "#FFC400",
    T = "#00BFA6";

  const catCol = {
    Build: {
      c1: C,
      c2: Y,
      tagBg: "#E3ECFF",
    },
    "Cloud & Security": {
      c1: C,
      c2: Y,
      tagBg: "#D9F6F1",
    },
    "Data & Ops": {
      c1: C,
      c2: Y,
      tagBg: "#FFE6E3",
    },
  };

  // IT Services with individual page links

  const all = [
    [
      "Web Development",
      "Fast, accessible websites and portals that serve millions.",
      "React · Next.js · Drupal",
      "Build",
      "/it-solutions/services/web-development",
    ],
    [
      "Mobile App Development",
      "Native and cross-platform apps for citizens and teams.",
      "Swift · Kotlin · Flutter",
      "Build",
      "/it-solutions/services/mobile-app-development",
    ],
    [
      "CRM Development",
      "Case management and CRM tailored to your workflows.",
      "Salesforce · Dynamics",
      "Build",
      "/it-solutions/services/crm-development",
    ],
    [
      "SaaS Development",
      "Multi-tenant platforms engineered to scale.",
      "Node · Go · Postgres",
      "Build",
      "/it-solutions/services/saas-development",
    ],
    [
      "Cloud Computing",
      "Migration, landing zones and cost-optimized operations.",
      "AWS · Azure · GCP",
      "Cloud & Security",
      "/it-solutions/services/cloud-computing",
    ],
    [
      "Cyber Security",
      "Assessments, hardening, monitoring and incident readiness.",
      "NIST · Zero Trust · SIEM",
      "Cloud & Security",
      "/it-solutions/services/cyber-security",
    ],
    [
      "Database Management & Mining",
      "Data platforms, analytics and AI-ready pipelines.",
      "Snowflake · SQL · Python",
      "Data & Ops",
      "/it-solutions/services/database-management-mining",
    ],
    [
      "Managed Services",
      "24/7 support, monitoring and continuous improvement.",
      "ITIL · SLAs · NOC",
      "Data & Ops",
      "/it-solutions/services/managed-services",
    ],
  ].map(([t, d, stack, cat, go]) => ({
    t,
    d,
    stack,
    cat,
    go,
    ...catCol[cat],
  }));

  const pal = [B, T, Y, C];

  return {
    wide: st.w >= 960,
    narrow: st.w < 960,

    menuOpen: !!st.menuOpen,

    toggleMenu: () =>
      updateState((s) => ({ menuOpen: !s.menuOpen })),

    closeMenu: () =>
      updateState({ menuOpen: false }),

    bentoCols:
      st.w < 640
        ? "repeat(2,minmax(0,1fr))"
        : "repeat(6,minmax(0,1fr))",

    spBig: st.w < 640 ? "span 2" : "span 4",
    spSm: st.w < 640 ? "span 1" : "span 2",
    spMid: st.w < 640 ? "span 2" : "span 3",

    bars: Array.from({ length: 18 }, (_, i) => ({
      h: 30 + ((i * 37) % 65),
      c: pal[i % 4],
      d: (1.6 + (i % 5) * 0.35).toFixed(2),
    })),

    marquee: [...Array(2)].flatMap(() =>
      [
        "AWS",
        "Microsoft Azure",
        "Google Cloud",
        "Salesforce",
        "React",
        "Kotlin",
        "Swift",
        "Terraform",
        "Kubernetes",
        "PostgreSQL",
      ].map((t, i) => ({
        t,
        c: pal[i % 4],
      }))
    ),

    tabs: [
      "All",
      "Build",
      "Cloud & Security",
      "Data & Ops",
    ].map((label) => ({
      label,
      pick: () => updateState({ tab: label }),
      bg: st.tab === label ? B : "transparent",
      fg: st.tab === label ? "#fff" : "#2A3445",
    })),

    services: all.filter(
      (s) => st.tab === "All" || s.cat === st.tab
    ),

    govCards: [
      {
        k: "NAICS",
        v: "541511 · 541512 · 541519",
        c: B,
      },
      {
        k: "UEI / CAGE",
        v: "[ to be added ]",
        c: T,
      },
      {
        k: "VEHICLES",
        v: "GSA MAS (target) · state master agreements",
        c: Y,
      },
      {
        k: "COMPLIANCE",
        v: "NIST 800-53 · Section 508 · WCAG 2.2 AA",
        c: C,
      },
      {
        k: "EXPERIENCE",
        v: "16 years · 810 projects · 350+ clients",
        c: B,
      },
      {
        k: "OFFICES",
        v: "San Ramon, CA · Tempe, AZ · Mumbai",
        c: T,
      },
    ],

    work: [
      {
        ind: "HEALTHCARE",
        title: "Patient portal rebuilt for accessibility and speed",
        tags: ["Web", "508"],
        img: "Portal screens",
        c: B,
      },
      {
        ind: "FINANCIAL SERVICES",
        title: "CRM consolidation for a multi-branch lender",
        tags: ["CRM", "Data"],
        img: "CRM dashboard",
        c: T,
      },
      {
        ind: "ENTERPRISE",
        title: "Cloud migration with zero downtime",
        tags: ["Cloud", "Security"],
        img: "Architecture diagram",
        c: Y,
      },
    ],

    phases: [
      {
        n: "01",
        c: B,
        time: "WEEK 1–4",
        title: "Discover",
        body: "Requirements, risks and a delivery plan with clear milestones.",
      },
      {
        n: "02",
        c: T,
        time: "SPRINTS",
        title: "Build",
        body: "Two-week sprints with demos and transparent reporting.",
      },
      {
        n: "03",
        c: Y,
        time: "PRE-LAUNCH",
        title: "Secure & Test",
        body: "Security, accessibility and performance testing.",
      },
      {
        n: "04",
        c: C,
        time: "ONGOING",
        title: "Operate",
        body: "Managed services, monitoring and continuous improvement.",
      },
    ],

    query: st.query,

    onInput: (e) =>
      updateState({ query: e.target.value }),

    onKey: (e) => {
      if (e.key === "Enter") run();
    },

    run: () => run(),

    samples: [
      "Modernize our claims portal",
      "Migrate to cloud securely",
      "A citizen mobile app",
    ].map((label) => ({
      label,
      pick: () => run(label),
    })),

    isIdle: st.phase === "idle",
    isThinking: st.phase === "thinking",
    isDone: st.phase === "done",

    planTitle: st.plan?.title ?? "",

    steps:
      st.plan && st.phase === "done"
        ? st.plan.steps
            .slice(0, st.shown)
            .map(([k, v]) => ({ k, v }))
        : [],

    allShown:
      !!st.plan && st.shown >= st.plan.steps.length,

    reset: () => {
      updateState({
        phase: "idle",
        query: "",
        plan: null,
        shown: 0,
      });
    },

    intents: [
      "RFP / RFI",
      "Build",
      "Cloud & Security",
      "Data & AI",
    ].map((label, i) => ({
      label,

      pick: () => updateState({ intent: i }),

      ...(st.intent === i
        ? {
            bd: B,
            bg: B,
            fg: "#fff",
          }
        : {
            bd: "#E1E7F3",
            bg: "#fff",
            fg: "#0B1220",
          }),
    })),

    sent: st.sent,
    notSent: !st.sent,

    send: () => updateState({ sent: true }),

    unsend: () => updateState({ sent: false }),
  };
}