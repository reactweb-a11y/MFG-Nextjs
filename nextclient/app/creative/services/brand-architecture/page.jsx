import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "Brand Architecture Consulting | Organise Your Brand Portfolio",
  description:
    "Create clarity across parent brands, sub-brands and product portfolios with Mind Frame Global's brand architecture services.",
};
export default function Page() {
  return (
    <main>
      <section className="ui-container-hero">
        <div className="ui-grid-adaptive-3">
          <div>
            <nav aria-label="Breadcrumb" className="service-breadcrumb">
              <Link href="/creative">Creative Hub</Link>
              <span>/</span>
              <Link href="/creative/services">{"Services"}</Link>
              <span>/</span>
              <span aria-current="page">{"Brand Architecture"}</span>
            </nav>
            <div className="service-eyebrow">
              {"BRANDING · BRAND ARCHITECTURE"}
            </div>
            <h1 className="service-title">
              {"Bring structure to every brand under your "}
              <span>{"roof."}</span>
            </h1>
          </div>
          <div>
            <p className="ui-body-copy-muted-18-2">
              {
                "As organisations grow, their brand portfolios can become difficult for customers and teams to navigate. New products, acquisitions, sub-brands and legacy identities can create overlap or confusion. Brand architecture defines how the pieces relate, what each brand is responsible for and how the portfolio should be presented."
              }
            </p>
            <div className="ui-row-wrap-12-2">
              <Link className="ui-button-accent" href={"/creative/contact"}>
                {"Talk to our team →"}
              </Link>
              <Link className="ui-button-outline" href={"/creative/work"}>
                {"See the work"}
              </Link>
            </div>
          </div>
        </div>
        <div className="ui-card-2">
          <img
            className="ui-image-cover"
            src={"/assets/creative-services/bring-structure.jfif"}
            alt={"Team planning a brand portfolio structure with sticky notes"}
            loading={"eager"}
          />
        </div>
      </section>
      <section className="ui-container-48">
        <div className="ui-row-center-2">
          <div className="ui-block-5">
            <div className="ui-eyebrow-blue">{"01"}</div>
            <h2 className="ui-section-title-9">
              {"Map the current portfolio"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "We review existing brands, products, audiences, market roles and the relationships between them."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/choose-structure.jfif"}
              alt={"Reviewing charts and data to map a brand portfolio"}
              loading={"lazy"}
            />
          </div>
        </div>
        <div className="ui-row-center-3">
          <div className="ui-block-5">
            <div className="ui-eyebrow-coral">{"02"}</div>
            <h2 className="ui-section-title-9">
              {"Choose a structure that fits"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "The strategic direction may involve a masterbrand, endorsed brands, a house of brands or a hybrid model. The right approach depends on recognition, audience expectations, business strategy and operational realities."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/clarify-naming.jfif"}
              alt={"Planning wall with notes arranging brand structure options"}
              loading={"lazy"}
            />
          </div>
        </div>
        <div className="ui-row-center-2">
          <div className="ui-block-5">
            <div className="ui-eyebrow-2">{"03"}</div>
            <h2 className="ui-section-title-9">
              {"Clarify naming and hierarchy"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "We define how parent brands, divisions, product names and sub-brands should relate, helping customers understand the offer and teams make consistent decisions."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/map-the-current.jfif"}
              alt={"Workshop defining brand naming and hierarchy"}
              loading={"lazy"}
            />
          </div>
        </div>
        <div className="ui-row-center-3">
          <div className="ui-block-5">
            <div className="ui-eyebrow-teal">{"04"}</div>
            <h2 className="ui-section-title-9">
              {"Create a practical roadmap"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "The work can include architecture principles, naming recommendations, portfolio maps, transition priorities and guidance for future launches or acquisitions."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/create-practical.jfif"}
              alt={"Presenting a brand roadmap to a team"}
              loading={"lazy"}
            />
          </div>
        </div>
      </section>
      <SelectedWork category="brand-architecture" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"Brand Architecture, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"When does a business need brand architecture?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "It is useful when a company has multiple products, divisions, acquisitions, sub-brands or overlapping identities that create confusion."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"What are common brand architecture models?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Common models include a branded house, house of brands, endorsed brands and hybrid structures. The best model depends on the business and its audiences."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can brand architecture support a rebrand?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. It can establish the portfolio structure before individual identities and communications are updated."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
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
          <Link href="/creative/services/search-engine-optimization">
            <span>
              <small>{"PERFORMANCE"}</small>
              <strong>{"Search Engine Optimization"}</strong>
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
                "Growing a portfolio or managing multiple brands? Let's create a clearer structure."
              }
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
