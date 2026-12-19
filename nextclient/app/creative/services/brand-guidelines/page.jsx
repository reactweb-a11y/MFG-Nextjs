import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "Brand Guidelines & Brand Standards | Mind Frame Global",
  description:
    "Give your teams a practical brand rulebook. Mind Frame Global develops usable brand guidelines for consistent visual and verbal communication.",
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
              <span aria-current="page">{"Brand Guidelines"}</span>
            </nav>
            <div className="service-eyebrow service-eyebrow-dark">
              {"BRANDING · BRAND GUIDELINES"}
            </div>
            <h1 className="service-title">
              {"Consistency is designed—not left to "}
              <span>{"chance."}</span>
            </h1>
            <p className="ui-body-copy-muted-19-2">
              {
                " Brand guidelines turn an identity into a system people can use. They help employees, agencies, vendors and partners apply the brand consistently without relying on guesswork. Mind Frame creates practical guidance that explains the rules, shows them in context and supports day-to-day brand use."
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
              className="ui-image-cover"
              src={"/assets/creative-services/consistency-designed.jfif"}
              alt={
                "Brand colour swatches and design materials representing brand guidelines"
              }
              loading={"lazy"}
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
            <h3 className="ui-card-title-5">{"Document the brand system"}</h3>
            <p className="ui-body-copy-muted">
              {
                "Guidelines can cover logo versions, clear space, minimum sizes, colour values, typography, imagery, graphic elements, layout and tone of voice."
              }
            </p>
          </div>
          <div className="ui-stack-12">
            <span className="ui-eyebrow-muted">{"02"}</span>
            <h3 className="ui-card-title-5">{"Show the rules in context"}</h3>
            <p className="ui-body-copy-muted">
              {
                "Examples help teams understand how the identity works across presentations, social media, digital experiences, stationery, advertising and other relevant applications."
              }
            </p>
          </div>
          <div className="ui-stack-12-2">
            <span className="ui-eyebrow-muted">{"03"}</span>
            <h3 className="ui-card-title-5">{"Make the guidelines usable"}</h3>
            <p className="ui-body-copy-muted">
              {
                "We structure the document around the people who need it. Clear examples, do-and-don't guidance and organised assets make the system easier to adopt. "
              }
            </p>
          </div>
          <div className="ui-stack-12-3">
            <span className="ui-eyebrow-muted">{"04"}</span>
            <h3 className="ui-card-title-5">{"Support consistent growth"}</h3>
            <p className="ui-body-copy-muted">
              {
                "As the business expands into new channels, markets or product lines, a clear brand system helps protect recognition while allowing controlled flexibility."
              }
            </p>
          </div>
        </div>
      </section>
      <SelectedWork category="brand-guidelines" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"Brand Guidelines, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"What should brand guidelines include?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "At minimum, they commonly document logo use, colours, typography, imagery and tone of voice. More comprehensive guides include templates and application examples."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can you create guidelines for an existing logo?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. We can document an existing identity system and identify areas where rules or assets need clarification."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can guidelines include templates?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. Presentation, social, document and other templates can be included when defined in the project scope."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/creative/services/brand-architecture">
            <span>
              <small>{"BRANDING"}</small>
              <strong>{"Brand Architecture"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/campaign-ideation">
            <span>
              <small>{"BRANDING"}</small>
              <strong>{"Campaign Ideation"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/search-engine-marketing">
            <span>
              <small>{"PERFORMANCE"}</small>
              <strong>{"Search Engine Marketing"}</strong>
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
                "Need your brand applied consistently across teams and channels? Let's organise the system."
              }
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
