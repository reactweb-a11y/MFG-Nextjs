import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
const accents = ["blue", "coral", "yellow", "teal"];
const service = {
  short: "web",
  headline: "Fast, accessible websites and portals that serve millions.",
  intro:
    "From public-facing agency sites to secure citizen portals, we design, build and maintain web platforms that load fast, pass accessibility audits and keep working on launch day.",
  glance: [
    ["BEST FOR", "Agency sites, citizen portals, intranets"],
    ["TIMELINE", "MVP in 10–14 weeks"],
    ["TEAM", "Lead, UX designer, 2–4 engineers, QA"],
    ["HOSTING", "Gov-cloud or your environment"],
  ],
  deliverHead: "Everything a modern public website needs, built in.",
  deliver: [
    [
      "Portals & self-service",
      "Applications, payments, case status and secure document upload.",
    ],
    [
      "Headless CMS",
      "Editors publish in minutes without developer help, on Drupal, WordPress VIP or headless.",
    ],
    [
      "Accessibility by design",
      "Section 508 and WCAG 2.2 AA tested with automated and manual audits.",
    ],
    [
      "Performance & SEO",
      "Core Web Vitals in the green, structured data and plain-language content.",
    ],
    [
      "Integrations",
      "Identity (Login.gov, Okta), payments, CRM and legacy APIs.",
    ],
    [
      "Multilingual",
      "Translation workflows and right-to-left support where needed.",
    ],
  ],
  steps: [
    ["Discover", "Stakeholder interviews, analytics review and content audit."],
    ["Design", "Information architecture, prototypes and usability testing."],
    ["Build", "Two-week sprints with demos and a live staging site."],
    ["Launch & care", "Zero-downtime cutover, training and ongoing support."],
  ],
  uses: [
    [
      "STATE AGENCIES",
      "Consolidate dozens of microsites into one accessible platform.",
    ],
    ["CITY & COUNTY", "Online permits, payments and service requests."],
    ["ENTERPRISE", "Corporate sites and partner portals that convert."],
  ],
  stack: [
    "React",
    "Next.js",
    "Drupal",
    "WordPress VIP",
    "Node.js",
    ".NET",
    "Tailwind",
    "Vercel / AWS",
  ],
  std: ["Section 508", "WCAG 2.2 AA", "USWDS-ready", "OWASP Top 10"],
};
export const metadata = {
  title: "Web Development | Mind Frame Global",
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
              <span aria-current="page">{"Web Development"}</span>
            </nav>
            <h1 className="service-title service-title-it">
              {"Web Development"}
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
      <SelectedWork site="it-solutions" category="web-development" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">04 — QUESTIONS</div>
          <h2>{"What buyers usually ask."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq" open>
            <summary>
              {"Can you work with our existing CMS?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. We modernize in place when it makes sense, or migrate content to a new platform with redirects so nothing breaks."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"How do you guarantee accessibility?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Every release goes through automated scans and manual screen-reader testing. We provide a conformance report at launch."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Who maintains the site after launch?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Your team, us, or both. We offer training plus optional managed support with agreed SLAs."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/it-solutions/services/mobile-app-development">
            <span>
              <small>{"Build"}</small>
              <strong>{"Mobile App Development"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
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
        </div>
      </nav>
      <section id="service-contact" className="service-cta">
        <div className="service-cta-inner">
          <img src="/assets/mf-icon.png" alt="" />
          <div>
            <h2>{"Planning a new site or portal?"}</h2>
            <p>A solutions architect replies within one business day.</p>
          </div>
          <Link href="/it-solutions/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </>
  );
}
