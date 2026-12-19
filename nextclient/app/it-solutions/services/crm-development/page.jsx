import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
const accents = ["blue", "coral", "yellow", "teal"];
const service = {
  short: "CRM",
  headline: "Case management and CRM shaped around how your teams work.",
  intro:
    "We configure, customize and integrate CRM platforms so every constituent, customer and case has one clear record and nothing falls through the cracks.",
  glance: [
    ["BEST FOR", "Case management, constituent services, sales"],
    ["TIMELINE", "First release in 8–12 weeks"],
    ["TEAM", "Solution architect, 2–3 developers, BA"],
    ["PLATFORMS", "Salesforce, Dynamics, custom"],
  ],
  deliverHead: "One record. Every interaction. Real reporting.",
  deliver: [
    [
      "Implementation",
      "Fresh Salesforce or Dynamics 365 setup, configured to your process.",
    ],
    [
      "Case management",
      "Intake, routing, SLAs and escalation for every request.",
    ],
    [
      "Custom apps",
      "Lightning and Power Apps components where standard features fall short.",
    ],
    [
      "Data migration",
      "Clean, deduplicated moves from spreadsheets and legacy systems.",
    ],
    [
      "Integrations",
      "Email, phone, web forms, ERP and finance systems connected.",
    ],
    ["Dashboards", "Leadership views of volume, response times and outcomes."],
  ],
  steps: [
    ["Assess", "Map current processes and pain points."],
    ["Design", "Data model, workflows and roles agreed up front."],
    ["Configure", "Iterative builds reviewed with your users."],
    ["Adopt", "Training, champions and post-launch tuning."],
  ],
  uses: [
    [
      "CONSTITUENT SERVICES",
      "311-style intake and tracking across departments.",
    ],
    ["GRANTS & PROGRAMS", "Applications, reviews and reporting in one place."],
    ["SALES & SERVICE", "Pipeline and support for growing businesses."],
  ],
  stack: [
    "Salesforce",
    "Service Cloud",
    "Dynamics 365",
    "Power Platform",
    "MuleSoft",
    "Apex",
    "Power BI",
    "Tableau",
  ],
  std: ["FedRAMP clouds", "Role-based access", "Audit trails", "Section 508"],
};
export const metadata = {
  title: "CRM Development | Mind Frame Global",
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
              <Link href="/it-solutions/services">{"Build"}</Link>
              <span>/</span>
              <span aria-current="page">{"CRM Development"}</span>
            </nav>
            <h1 className="service-title service-title-it">
              {"CRM Development"}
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
      <SelectedWork site="it-solutions" category="crm-development" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">04 — QUESTIONS</div>
          <h2>{"What buyers usually ask."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq" open>
            <summary>
              {"Salesforce or Dynamics?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "We're platform-neutral. We compare licensing, existing Microsoft use and your team's skills before recommending."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can you fix a CRM nobody uses?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. Most adoption problems are process and training issues. We start with a health check."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Is our data secure?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "We use government-cloud editions where required, with field-level security and full audit logs."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/it-solutions/services/database-management-mining">
            <span>
              <small>{"Run & Secure"}</small>
              <strong>{"Database Management & Mining"}</strong>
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
          <Link href="/it-solutions/services/managed-services">
            <span>
              <small>{"Run & Secure"}</small>
              <strong>{"Managed Services"}</strong>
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
            <h2>{"Ready for one source of truth?"}</h2>
            <p>A solutions architect replies within one business day.</p>
          </div>
          <Link href="/it-solutions/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </>
  );
}
