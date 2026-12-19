import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
const accents = ["blue", "coral", "yellow", "teal"];
const service = {
  short: "security",
  headline: "Assessments, hardening, monitoring and incident readiness.",
  intro:
    "We help agencies and businesses find their weak spots, fix them, and stay watchful, with controls mapped to the frameworks your auditors expect.",
  glance: [
    ["BEST FOR", "Audits, ATO support, zero-trust programs"],
    ["TIMELINE", "Assessment in 2–4 weeks"],
    ["TEAM", "Security lead, analysts, cloud engineer"],
    ["FRAMEWORKS", "NIST, CIS, ISO 27001"],
  ],
  deliverHead: "Know your risk. Reduce it. Prove it.",
  deliver: [
    [
      "Risk assessments",
      "Gap analysis against NIST CSF and 800-53 with a prioritized roadmap.",
    ],
    [
      "Penetration testing",
      "Web, mobile, API and network testing with clear fixes.",
    ],
    [
      "Zero-trust architecture",
      "Identity-first access, segmentation and least privilege.",
    ],
    [
      "ATO & compliance support",
      "System security plans, control evidence and POA&Ms.",
    ],
    ["Monitoring", "SIEM setup, alert tuning and 24/7 escalation."],
    ["Incident readiness", "Response plans, tabletop exercises and playbooks."],
  ],
  steps: [
    ["Assess", "Interviews, scans and a control gap report."],
    ["Prioritize", "Risk-ranked roadmap with quick wins."],
    ["Harden", "Fix, configure and document controls."],
    ["Monitor", "Continuous monitoring and quarterly reviews."],
  ],
  uses: [
    ["AGENCIES", "Prepare for ATO and annual assessments."],
    ["MUNICIPALITIES", "Ransomware readiness on a public-sector budget."],
    ["ENTERPRISE", "Customer security questionnaires and SOC 2."],
  ],
  stack: [
    "Microsoft Sentinel",
    "Splunk",
    "CrowdStrike",
    "Okta",
    "Entra ID",
    "Burp Suite",
    "Tenable",
    "Wiz",
  ],
  std: ["NIST 800-53", "NIST CSF 2.0", "CIS Controls", "Zero Trust (M-22-09)"],
};
export const metadata = {
  title: "Cyber Security | Mind Frame Global",
  description: service.intro,
};
export default function Page() {
  return (
    <>
      {/* Hero */}
      <section className="ui-section-white-2">
        <div aria-hidden="true" className="ui-decoration-2" />
        <div className="ui-container-hero-grid-40">
          <div>
            <nav aria-label="Breadcrumb" className="service-breadcrumb">
              <Link href="/it-solutions">IT Solutions</Link>
              <span>/</span>
              <Link href="/it-solutions/services">{"Run & Secure"}</Link>
              <span>/</span>
              <span aria-current="page">{"Cyber Security"}</span>
            </nav>
            <h1 className="service-title service-title-it">
              {"Cyber Security"}
            </h1>
            <p className="ui-body-copy-blue">{service.headline}</p>
            <p className="ui-body-copy-muted-18">{service.intro}</p>
            <div className="ui-row-wrap-12">
              <Link href="/it-solutions/contact" className="ui-button-primary">
                Scope my {service.short} project →
              </Link>
              <Link href="/it-solutions/ai-scope" className="ui-button-light-2">
                Try Quick Scope ✦
              </Link>
            </div>
          </div>
          <div className="ui-grid-20">
            <div className="ui-row-between">
              <span aria-hidden="true" className="ui-decoration-56">
                <span className="ui-decoration-coral" />
                <span className="ui-decoration-yellow-40" />
              </span>
              <span className="ui-eyebrow-muted-2">AT A GLANCE</span>
            </div>
            <dl className="ui-grid-4">
              {service.glance.map(([key, value]) => (
                <div key={key} className="ui-grid-16">
                  <dt className="ui-dt">{key}</dt>
                  <dd className="ui-dd">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* What we deliver */}
      <section aria-labelledby="it-deliver-title" className="ui-container-18">
        <div className="ui-eyebrow-blue-2">01 — WHAT WE DELIVER</div>
        <h2 id="it-deliver-title" className="ui-section-title-4">
          {service.deliverHead}
        </h2>
        <div className="ui-grid-16-2">
          {service.deliver.map(([title, description], i) => (
            <article key={title} className="ui-card-white">
              <span
                className="ui-eyebrow-blue-3"
                data-tone={accents[i % accents.length]}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="ui-card-title">{title}</h3>
              <p className="ui-body-copy-muted-15-5">{description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* How we do it */}
      <section aria-labelledby="it-process-title" className="ui-container-18-2">
        <div className="ui-card-dark">
          <div aria-hidden="true" className="ui-decoration-3" />
          <div className="ui-block-2">
            <div className="ui-eyebrow-teal-2">02 — HOW WE DO IT</div>
            <h2 id="it-process-title" className="ui-section-title-5">
              Four phases. Clear sign-offs at each one.
            </h2>
            <div className="ui-grid-adaptive-14">
              {service.steps.map(([title, description], i) => (
                <article key={title} className="ui-card">
                  <span
                    className="ui-decoration-dark"
                    data-tone={accents[i % accents.length]}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="ui-card-title-2">{title}</h3>
                  <p className="ui-body-copy-muted-15">{description}</p>
                </article>
              ))}
            </div>
          </div>
          <div aria-hidden="true" className="ui-decoration-4">
            {accents.map((color) => (
              <span key={color} className="ui-detail" data-tone={color} />
            ))}
          </div>
        </div>
      </section>

      {/* Who it is for, technology and standards */}
      <section
        aria-labelledby="it-audience-title"
        className="ui-container-grid"
      >
        <div>
          <div className="ui-eyebrow-blue-2">03 — WHO IT'S FOR</div>
          <h2 id="it-audience-title" className="ui-section-title-6">
            Built for teams like yours.
          </h2>
          <div className="ui-grid">
            {service.uses.map(([who, what], i) => (
              <article
                key={who}
                className="ui-card-white-2"
                data-tone={accents[(i + 1) % accents.length]}
              >
                <span className="ui-eyebrow-muted-3">{who}</span>
                <span className="ui-label">{what}</span>
              </article>
            ))}
          </div>
        </div>
        <div className="ui-grid-28">
          <div>
            <h3 className="ui-card-title-blue">TECHNOLOGY</h3>
            <div className="ui-row-wrap-8">
              {service.stack.map((item) => (
                <span key={item} className="ui-label-2">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="ui-card-title-blue">STANDARDS WE WORK TO</h3>
            <div className="ui-grid-adaptive-10-2">
              {service.std.map((item) => (
                <div key={item} className="ui-row-center-10">
                  <span aria-hidden="true" className="ui-label-dark">
                    ✓
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <SelectedWork site="it-solutions" category="cyber-security" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">04 — QUESTIONS</div>
          <h2>{"What buyers usually ask."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq" open>
            <summary>
              {"How quickly can you start?"}
              <span aria-hidden="true" />
            </summary>
            <p>{"An initial assessment can usually start within two weeks."}</p>
          </details>
          <details name="service-faq">
            <summary>
              {"Do you help after an incident?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. We support containment and recovery, and coordinate with your insurer and authorities."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can you support our ATO?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. We prepare documentation and evidence, and work alongside your assessor."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/it-solutions/services/cloud-computing">
            <span>
              <small>{"Run & Secure"}</small>
              <strong>{"Cloud Computing"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/it-solutions/services/managed-services">
            <span>
              <small>{"Run & Secure"}</small>
              <strong>{"Managed Services"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/it-solutions/services/saas-development">
            <span>
              <small>{"Build"}</small>
              <strong>{"SaaS Development"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </nav>
      <section id="service-contact" className="service-cta">
        <div className="service-cta-inner">
          <img src="/assets/mf-icon.png" alt="" />
          <div>
            <h2>{"Worried about your security posture?"}</h2>
            <p>A solutions architect replies within one business day.</p>
          </div>
          <Link href="/it-solutions/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </>
  );
}
