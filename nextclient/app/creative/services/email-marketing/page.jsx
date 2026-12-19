import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "Email Marketing & Automation Agency | Mind Frame Global",
  description:
    "Build relevant email campaigns and automated customer journeys that support lead nurturing, retention and customer communication.",
};
export default function Page() {
  return (
    <main>
      <section className="ui-section-dark-2">
        <div className="ui-decoration-6"></div>
        <div className="ui-container-hero-grid-40-3">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="service-breadcrumb service-breadcrumb-dark"
            >
              <Link href="/creative">Creative Hub</Link>
              <span>/</span>
              <Link href="/creative/services">{"Services"}</Link>
              <span>/</span>
              <span aria-current="page">{"Email Marketing"}</span>
            </nav>
            <div className="service-eyebrow service-eyebrow-dark">
              {"PERFORMANCE · EMAIL MARKETING"}
            </div>
            <h1 className="service-title">
              {"Make every message worth "}
              <span>{"opening."}</span>
            </h1>
            <p className="ui-body-copy-muted-19-2">
              {
                " Email remains a useful channel for communicating with prospects and customers when messages are relevant, timely and expected. Mind Frame develops email programmes around audience needs and lifecycle stages, combining campaign planning, content, segmentation and automation to support meaningful engagement."
              }
            </p>
            <div className="ui-row-wrap">
              <Link className="ui-button-accent" href={"/creative/contact"}>
                {"Talk to our team →"}
              </Link>
              <Link className="ui-button-outline-2" href={"/creative/work"}>
                {"See the work"}
              </Link>
            </div>
          </div>
          <div className="ui-card-4">
            <img
              className="ui-image-cover-2"
              src={"/assets/creative-services/email-marketing-1.jpg"}
              alt={"Laptop showing an email inbox and campaign messages"}
            />
          </div>
        </div>
      </section>
      <section className="ui-container-section">
        <div className="ui-eyebrow-blue">{"01 — WHAT WE DO"}</div>
        <h2 className="ui-section-title">{" How the work comes together."}</h2>
        <div className="ui-grid-adaptive">
          <div className="ui-stack">
            <span className="ui-eyebrow-muted">{"01"}</span>
            <h3 className="ui-card-title-5">{"Map the customer lifecycle"}</h3>
            <p className="ui-body-copy-muted">
              {
                "We identify key audience groups, lifecycle stages and communication moments—from enquiry and onboarding to repeat engagement and retention."
              }
            </p>
          </div>
          <div className="ui-stack-12">
            <span className="ui-eyebrow-muted">{"02"}</span>
            <h3 className="ui-card-title-5">{"Create useful messages"}</h3>
            <p className="ui-body-copy-muted">
              {
                "Email content should have a clear purpose, a relevant subject line and one understandable next step. We align messaging with the brand voice and campaign objective."
              }
            </p>
          </div>
          <div className="ui-stack-12-2">
            <span className="ui-eyebrow-muted">{"03"}</span>
            <h3 className="ui-card-title-5">
              {"Build journeys and automation"}
            </h3>
            <p className="ui-body-copy-muted">
              {
                "Where supported by the platform and data, workflows can trigger communications based on actions, preferences or lifecycle events."
              }
            </p>
          </div>
          <div className="ui-stack-12-3">
            <span className="ui-eyebrow-muted">{"04"}</span>
            <h3 className="ui-card-title-5">{"Measure and improve"}</h3>
            <p className="ui-body-copy-muted">
              {
                "Reporting can review delivery, engagement, clicks, conversions, unsubscribes and other meaningful indicators, while respecting consent and applicable privacy requirements."
              }
            </p>
          </div>
        </div>
      </section>
      <SelectedWork category="email-marketing" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"Email Marketing, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"What is email automation?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Email automation sends relevant messages based on defined triggers, audience attributes or lifecycle events rather than requiring each message to be sent manually."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can you work with an existing email platform?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes, subject to access, platform capability and the agreed scope. We can review the current setup and recommend improvements."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"How do you approach email consent?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Email programmes should follow applicable privacy, consent and unsubscribe requirements in the markets where messages are sent."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/creative/services/content-marketing">
            <span>
              <small>{"PERFORMANCE"}</small>
              <strong>{"Content Marketing"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/logo-design">
            <span>
              <small>{"CREATIVE"}</small>
              <strong>{"Logo Design"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/ui-ux-design">
            <span>
              <small>{"CREATIVE"}</small>
              <strong>{"UI / UX Design"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </nav>
      <section id="service-contact" className="service-cta">
        <div className="service-cta-inner">
          <div>
            <h2>
              {
                "Want to turn email into a more useful customer channel? Let's map the journey."
              }
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
