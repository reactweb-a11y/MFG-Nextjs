"use client";
import { useState, useEffect, useCallback } from "react";
import { creativeWork } from "../../data/creativeWork";
const P = {
    creative: {
      key: "creative",
      n: "01",
      short: "Creative",
      name: "Creative Solutions",
      color: "#FF5A4D",
      outcome: "ATTENTION",
      line: "Ideas made visible — marks, interfaces, films and print people remember.",
      long: "A studio of designers, animators and filmmakers who turn strategy into work people stop for — across screen, print and broadcast.",
      promise: "Craft that holds up at billboard scale and on a 6-inch screen.",
      items: [
        {
          t: "Logo Designing",
          go: "/creative/services/logo-design",
          d: "Distinctive marks built to scale from favicon to signage.",
          out: ["Logo suite", "Usage rules", "Source files"],
        },
        {
          t: "UI / UX Designing",
          go: "/creative/services/ui-ux-design",
          d: "Research-led interfaces for sites and apps that convert.",
          out: ["User flows", "Hi-fi screens", "Prototype"],
        },
        {
          t: "Creative Designing",
          go: "/creative/services/creative-design",
          d: "Campaign key visuals, social, packaging and collateral.",
          out: ["Key visuals", "Social kits", "Packaging"],
        },
        {
          t: "2D / 3D Animation",
          go: "/creative/services/2d-3d-animation",
          d: "Explainers and motion systems that make complex simple.",
          out: ["Storyboards", "Motion", "Explainers"],
        },
        {
          t: "Corporate Films & TVCs",
          go: "/creative/services/corporate-films-tvcs",
          d: "Script-to-screen production for brand films and broadcast.",
          out: ["Script", "Production", "Edits & cutdowns"],
        },
        {
          t: "Print Ads",
          go: "/creative/services/print-advertising",
          d: "Press, outdoor and point-of-sale that read in a glance.",
          out: ["Press ads", "OOH", "POS"],
        },
      ],
    },
    branding: {
      key: "branding",
      n: "02",
      short: "Branding",
      name: "Branding Solutions",
      color: "#0D5BD7",
      outcome: "CLARITY",
      line: "Positioning, identity and systems that make every touchpoint unmistakably yours.",
      long: "We define what you stand for, then build the identity, architecture and guidelines that keep every team telling the same story.",
      promise: "A brand your whole organization can explain in one sentence.",
      items: [
        {
          t: "Brand Strategy",
          go: "/creative/services/brand-strategy",
          d: "Positioning, audience insight and a story worth repeating.",
          out: ["Research", "Positioning", "Messaging"],
        },
        {
          t: "Brand Identity",
          go: "/creative/services/brand-identity",
          d: "Visual and verbal identity systems, built to flex.",
          out: ["Identity system", "Voice", "Templates"],
        },
        {
          t: "Brand Guidelines",
          go: "/creative/services/brand-guidelines",
          d: "Clear, usable rules that keep every team on-brand.",
          out: ["Guidelines", "Asset library", "Training"],
        },
        {
          t: "Brand Architecture",
          go: "/creative/services/brand-architecture",
          d: "Order for portfolios, sub-brands and acquisitions.",
          out: ["Portfolio audit", "Naming", "Hierarchy"],
        },
        {
          t: "Campaign Ideation",
          go: "/creative/services/campaign-ideation",
          d: "Big platform ideas that travel across every channel.",
          out: ["Concepts", "Platform idea", "Roll-out plan"],
        },
      ],
    },
    performance: {
      key: "performance",
      n: "03",
      short: "Performance",
      name: "Performance Marketing",
      color: "#00BFA6",
      outcome: "GROWTH",
      line: "Search, social, email and content — engineered for measurable ROI.",
      long: "Media and content programs planned against your revenue goals, optimized weekly and reported in plain English.",
      promise: "Every dollar tracked from first click to closed deal.",
      items: [
        {
          t: "Search Engine Marketing",
          go: "/creative/services/search-engine-marketing",
          d: "Paid search that captures demand at the right cost.",
          out: ["Google Ads", "Bing", "Landing pages"],
        },
        {
          t: "Search Engine Optimization",
          go: "/creative/services/search-engine-optimization",
          d: "Technical, content and local SEO that compounds.",
          out: ["Audit", "Content plan", "Local SEO"],
        },
        {
          t: "Social Media Advertising",
          go: "/creative/services/social-media-advertising",
          d: "Paid social built on creative testing.",
          out: ["Meta", "LinkedIn", "TikTok"],
        },
        {
          t: "Email Marketing",
          go: "/creative/services/email-marketing",
          d: "Lifecycle journeys that nurture and retain.",
          out: ["Automations", "Templates", "Reporting"],
        },
        {
          t: "Content Marketing",
          go: "/creative/services/content-marketing",
          d: "Editorial programs that earn trust and traffic.",
          out: ["Strategy", "Articles", "Video"],
        },
      ],
    },
  };

// Related case studies use the exact service slugs in creativeWork.js.
export function getRelatedWork(category) {
  if (!category) return [];

  return creativeWork.filter(
    (work) => Array.isArray(work.services) && work.services.includes(category)
  );
}

const PLANS = {
    brand: {
      title: "Rebrand & launch",
      steps: [
        ["Lead with", "Brand Strategy → Brand Identity"],
        ["Then", "Campaign Ideation + Creative Designing for launch assets"],
        ["Sustain with", "Local SEO and paid social to announce"],
        [
          "First 30 days",
          "Stakeholder interviews, competitor audit, positioning workshop",
        ],
      ],
    },
    leads: {
      title: "Demand & lead generation",
      steps: [
        ["Lead with", "Search Engine Marketing + Social Media Advertising"],
        ["Then", "Landing-page UI/UX and creative testing"],
        ["Sustain with", "Email nurture + Content Marketing"],
        [
          "First 30 days",
          "Tracking audit, keyword map, first 3 ad concepts live",
        ],
      ],
    },
    film: {
      title: "Brand film & awareness",
      steps: [
        ["Lead with", "Campaign Ideation → Corporate Film / TVC"],
        ["Then", "2D/3D cutdowns for social and pre-roll"],
        ["Sustain with", "Paid social + YouTube distribution"],
        ["First 30 days", "Creative brief, 3 scripts, production plan"],
      ],
    },
  };


const initialState = (props = {}) => ({
    w: 1024,
    menuOpen: false,
    page: null,
    pillar: props.pillar ?? "creative",
    filter: "All",
    query: "",
    phase: "idle",
    plan: null,
    shown: 0,
    tick: 0,
    needs: ["Branding"],
    budget: "$25–50k",
    sent: false,
  });

export default function useCreative(props = {}, { responsive = false, planner = false } = {}) {
  const [st, setState] = useState(() => initialState(props));
  // Merge partial state updates, matching the original component behavior.
  const updateState = useCallback((update) => setState((previous) => {
    const patch = typeof update === "function" ? update(previous) : update;
    return patch == null ? previous : { ...previous, ...patch };
  }), []);

  useEffect(() => {
    if (!responsive) return;
    const onResize = () => updateState({ w: window.innerWidth });
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [responsive, updateState]);

  // Schedule one planner step at a time; cleanup handles reset and unmount.
  useEffect(() => {
    if (!planner || !st.plan || st.phase === "idle" ||
        (st.phase === "done" && st.shown >= st.plan.steps.length)) return;
    const timer = setTimeout(() => {
      updateState((previous) => {
        if (previous.phase === "thinking") {
          return previous.tick > 5
            ? { phase: "done", tick: 0 }
            : { tick: previous.tick + 1 };
        }
        if (previous.phase === "done" && previous.plan && previous.shown < previous.plan.steps.length) {
          return { shown: previous.shown + 1 };
        }
        return null;
      });
    }, 260);
    return () => clearTimeout(timer);
  }, [planner, st.phase, st.plan, st.tick, st.shown, st.runId, updateState]);

  return buildValues(props, st, updateState);
}

// Static pages need data, not state or browser subscriptions.
export function getCreativeValues(props = {}) {
  return buildValues(props, initialState(props), () => {});
}

function buildValues(props, st, updateState) {
  const go = (page, pillar) =>
    page === "home"
      ? "/creative"
      : page === "pillar"
        ? "/creative/services/" + pillar
        : "/creative/" + page;
  const run = (q) => {
    const query = typeof q === "string" ? q : st.query;
    if (!query.trim()) return;
    const s = query.toLowerCase();
    const plan = /film|video|tvc|awareness|story/.test(s)
      ? PLANS.film
      : /lead|sales|traffic|seo|ads|patients|grow/.test(s)
        ? PLANS.leads
        : PLANS.brand;
    updateState((previous) => ({ query, phase: "thinking", plan, shown: 0, tick: 0, runId: (previous.runId || 0) + 1 }));
  };
  function chip(on) {
    return on
      ? { bd: "#0A1626", bg: "#0A1626", fg: "#fff" }
      : { bd: "#D2CEC4", bg: "#fff", fg: "#0A1626" };
  }

    const page = props.startPage ?? "home";
    const pillars = Object.values(P).map((p) => ({
      ...p,
      go: go("pillar", p.key),
      items: p.items.map((it, i) => ({
        ...it,
        i: String(i + 1).padStart(2, "0"),
      })),
    }));
    const pl = pillars.find((p) => p.key === st.pillar);
    const navDefs = [
      ["Services", "services"],
      ["Work", "work"],
      ["Industries", "industries"],
      ["About", "about"],
      ["Contact", "contact"],
    ];
    const navOn = page === "pillar" ? "services" : page;
    const indList = [
      [
        "Healthcare",
        "Patient-first brands and compliant campaigns for providers and health systems.",
      ],
      [
        "Dental",
        "Practice branding and local search that fills the appointment book.",
      ],
      [
        "Financial Services",
        "Trust-building identity and performance media for lenders, insurers and fintech.",
      ],
      [
        "Food & Beverage",
        "Menus, packaging, social and OOH that make people hungry.",
      ],
      [
        "Real Estate",
        "Launch campaigns and lead funnels for developers and brokerages.",
      ],
      ["FMCG", "Shelf-ready packaging, TVCs and retail activation."],
      ["Startups & SMBs", "From first logo to Series B brand refresh."],
      [
        "Non-Profit & Public Sector",
        "Awareness campaigns and accessible communications that drive action.",
      ],
    ];
    return {
      wide: st.w >= 960,
      narrow: st.w < 960,
      menuOpen: !!st.menuOpen,
      toggleMenu: () => updateState((s) => ({ menuOpen: !s.menuOpen })),
      closeMenu: () => updateState({ menuOpen: false }),
      nav: navDefs.map(([label, k]) => ({
        label,
        go: go(k),
        fg: navOn === k ? "#fff" : "rgba(255,255,255,.75)",
        bg: navOn === k ? "rgba(255,255,255,.1)" : "transparent",
      })),
      goHome: go("home"),
      goContact: go("contact"),
      goWork: go("work"),
      goInd: go("industries"),
      isHome: page === "home",
      isServices: page === "services",
      isPillar: page === "pillar",
      isWork: page === "work",
      isInd: page === "industries",
      isAbout: page === "about",
      isContact: page === "contact",
      showCta: page !== "contact",
      showAI: props.showAIPlanner ?? true,
      pillars,
      pl,
      pillarTabs: pillars.map((p) => ({
        name: p.name,
        go: p.go,
        ...(p.key === st.pillar
          ? { bd: "#fff", bg: "#fff", fg: "#0A1626" }
          : { bd: "rgba(255,255,255,.2)", bg: "transparent", fg: "#fff" }),
      })),
      stats: [
        { v: "16", k: "YEARS IN BUSINESS" },
        { v: "350+", k: "SATISFIED CLIENTS" },
        { v: "810", k: "PROJECTS DELIVERED" },
        { v: "3", k: "OFFICES · US & INDIA" },
      ],
      clients: [
        "Microsoft",
        "Dell",
        "Canon",
        "HDFC",
        "Tata Insurance",
        "MakeMyTrip",
        "OYO",
        "Sun Pharma",
        "Haldiram's",
        "PerkinElmer",
      ],
      featured: creativeWork.slice(0, 3),
      relatedWork: getRelatedWork(props.workCategory),
      filters: ["All", "Creative", "Branding", "Performance"].map((f) => ({
        label: f,
        pick: () => updateState({ filter: f }),
        ...chip(st.filter === f),
      })),
      workList: creativeWork.filter(
        (w) => st.filter === "All" || w.pillar === st.filter,
      ),
      phases: [
        {
          n: "01",
          time: "WEEK 1–2",
          title: "Discover",
          body: "Audit your brand, audience, competitors and channels. Agree on the numbers that matter.",
        },
        {
          n: "02",
          time: "WEEK 3–4",
          title: "Define",
          body: "Positioning, creative strategy and a media plan — signed off before production.",
        },
        {
          n: "03",
          time: "WEEK 5+",
          title: "Create",
          body: "Identity, campaigns, film and content, reviewed in short, predictable cycles.",
        },
        {
          n: "04",
          time: "ONGOING",
          title: "Grow",
          body: "Launch, test and optimize. Monthly reporting in plain English.",
        },
      ],
      industries: indList.map(([t, d], i) => ({
        t,
        d,
        n: String(i + 1).padStart(2, "0"),
      })),
      values: [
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
      ],
      offices: [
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
      ],
      query: st.query,
      onInput: (e) => updateState({ query: e.target.value }),
      onKey: (e) => {
        if (e.key === "Enter") run();
      },
      run: () => run(),
      samples: [
        "Rebrand our dental group",
        "More leads for our real estate launch",
        "A brand film for our 15th anniversary",
      ].map((label) => ({ label, pick: () => run(label) })),
      isIdle: st.phase === "idle",
      isThinking: st.phase === "thinking",
      isDone: st.phase === "done",
      dots: "●".repeat((st.tick % 3) + 1),
      planTitle: st.plan?.title ?? "",
      planSteps:
        st.plan && st.phase === "done"
          ? st.plan.steps.slice(0, st.shown).map(([k, v]) => ({ k, v }))
          : [],
      allShown: !!st.plan && st.shown >= st.plan.steps.length,
      reset: () => {
        updateState({ phase: "idle", query: "", plan: null, shown: 0 });
      },
      needChips: ["Creative", "Branding", "Performance"].map((label) => ({
        label,
        ...chip(st.needs.includes(label)),
        pick: () =>
          updateState((s) => ({
            needs: s.needs.includes(label)
              ? s.needs.filter((x) => x !== label)
              : [...s.needs, label],
          })),
      })),
      budgetChips: ["< $10k", "$10–25k", "$25–50k", "$50k+"].map((label) => ({
        label,
        ...chip(st.budget === label),
        pick: () => updateState({ budget: label }),
      })),
      sent: st.sent,
      notSent: !st.sent,
      send: () => updateState({ sent: true }),
      unsend: () => updateState({ sent: false }),
    };
}
