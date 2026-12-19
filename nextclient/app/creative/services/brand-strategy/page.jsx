import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "Brand Strategy Agency | Positioning, Research & Messaging",
  description:
    "Clarify your market position, audience, value proposition and brand story with Mind Frame Global’s brand strategy services.",
};
export default function Page() {
  return (
    <main>
      <section className="creative-brand-strategy-hero-section">
        <div className="ui-container-hero-grid-40-2">
          <div>
            <nav aria-label="Breadcrumb" className="service-breadcrumb">
              <Link href="/creative">Creative Hub</Link>
              <span>/</span>
              <Link href="/creative/services">{"Services"}</Link>
              <span>/</span>
              <span aria-current="page">{"Brand Strategy"}</span>
            </nav>
            <div className="service-eyebrow">{"SERVICES · BRAND STRATEGY"}</div>
            <h1 className="service-title service-title-large">
              {"Know what you stand for, and why it "}
              <span>{"matters."}</span>
            </h1>
            <p className="ui-body-copy-muted-19-3">
              {
                " Brand strategy gives a business a clear foundation for how it presents itself and competes. Mind Frame helps organisations understand their audience, define meaningful differentiation and express a consistent value proposition, connecting business ambition with the perceptions and needs of the people a brand wants to reach."
              }
            </p>
            <div className="ui-row-wrap">
              <Link className="ui-button-accent" href={"/creative/contact"}>
                {"Start a strategy conversation →"}
              </Link>
              <Link className="ui-button-outline" href={"/creative/work"}>
                {"See brand work"}
              </Link>
            </div>
          </div>
          <div className="creative-brand-strategy-block">
            <div className="creative-brand-strategy-decoration">
              <span className="creative-brand-strategy-label">
                {"04 · MESSAGE"}
              </span>
              <span className="creative-brand-strategy-shape"></span>
            </div>
            <div className="creative-brand-strategy-decoration-2">
              <span className="creative-brand-strategy-label">
                {"03 · PROMISE"}
              </span>
              <span className="creative-brand-strategy-shape-2"></span>
            </div>
            <div className="creative-brand-strategy-decoration-3">
              <span className="creative-brand-strategy-label">
                {"02 · POSITION"}
              </span>
              <span className="creative-brand-strategy-shape-3"></span>
            </div>
            <div className="creative-brand-strategy-decoration-4">
              <span className="creative-brand-strategy-label">
                {"01 · AUDIENCE"}
              </span>
              <span className="creative-brand-strategy-shape-4"></span>
            </div>
            <div className="creative-brand-strategy-decoration-5">
              {" STRATEGY → IDENTITY"}
              <br />
              <span className="ui-text-dark">
                {"Direction first. Expression second."}
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="ui-section-white">
        <div className="ui-container-section-64">
          <div className="ui-eyebrow-blue">{"01 — OUR APPROACH"}</div>
          <h2 className="ui-section-title">
            {" Four moves from insight to a strategy your teams can use."}
          </h2>
          <div className="ui-grid-5">
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="creative-brand-strategy-label-2">{"01"}</span>
                <h3 className="creative-brand-strategy-card-title">
                  {"Understand the business and market"}
                </h3>
              </div>
              <p className="creative-brand-strategy-paragraph-2">
                {
                  "We review the business model, audience, category, competitors and current brand perception using available research, stakeholder input and existing materials."
                }
              </p>
            </div>
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="creative-brand-strategy-label-3">{"02"}</span>
                <h3 className="creative-brand-strategy-card-title">
                  {"Define a position worth owning"}
                </h3>
              </div>
              <p className="creative-brand-strategy-paragraph-2">
                {
                  "We clarify the audience, category, value proposition, points of difference, reasons to believe and the role the brand should play in customers’ lives."
                }
              </p>
            </div>
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="creative-brand-strategy-label-4">{"03"}</span>
                <h3 className="creative-brand-strategy-card-title">
                  {"Build a message people can repeat"}
                </h3>
              </div>
              <p className="creative-brand-strategy-paragraph-2">
                {
                  "The strategy can become a positioning statement, brand promise, messaging hierarchy, elevator pitch, tone-of-voice principles and communication priorities."
                }
              </p>
            </div>
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="creative-brand-strategy-label-5">{"04"}</span>
                <h3 className="creative-brand-strategy-card-title">
                  {"Make strategy actionable"}
                </h3>
              </div>
              <p className="creative-brand-strategy-paragraph-2">
                {
                  "A useful strategy guides decisions across identity, campaigns, content, customer experience and future growth. We turn the direction into practical next steps."
                }
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="ui-section-dark">
        <div className="creative-brand-strategy-container-3">
          <div>
            <div className="ui-eyebrow-teal">
              {"02 — WHAT A STRATEGY CAN INCLUDE"}
            </div>
            <h2 className="creative-brand-strategy-section-title-2">
              {" A foundation, not a slide deck that sits in a drawer."}
            </h2>
            <p className="creative-brand-strategy-paragraph-3">
              {
                " Depending on the engagement, the work can include audience and competitor review, positioning, value proposition, brand promise, messaging and tone-of-voice direction."
              }
            </p>
            <div className="ui-row-wrap-8">
              <span className="creative-brand-strategy-label-6">
                {"Audience & competitor review"}
              </span>
              <span className="creative-brand-strategy-label-6">
                {"Positioning statement"}
              </span>
              <span className="creative-brand-strategy-label-6">
                {"Value proposition"}
              </span>
              <span className="creative-brand-strategy-label-6">
                {"Brand promise"}
              </span>
              <span className="creative-brand-strategy-label-6">
                {"Messaging hierarchy"}
              </span>
              <span className="creative-brand-strategy-label-6">
                {"Elevator pitch"}
              </span>
              <span className="creative-brand-strategy-label-6">
                {"Tone-of-voice principles"}
              </span>
              <span className="creative-brand-strategy-label-6">
                {"Communication priorities"}
              </span>
            </div>
          </div>
          <div className="creative-brand-strategy-card">
            <div className="creative-brand-strategy-eyebrow-3">
              {"WHEN TO INVEST IN STRATEGY "}
            </div>
            <div className="creative-brand-strategy-grid-3">
              <div className="creative-brand-strategy-row-4">
                <span className="creative-brand-strategy-shape-5"></span>
                {"Launching a new business or brand"}
              </div>
              <div className="creative-brand-strategy-row-4">
                <span className="creative-brand-strategy-shape-5"></span>
                {"Entering a new market"}
              </div>
              <div className="creative-brand-strategy-row-4">
                <span className="creative-brand-strategy-shape-5"></span>
                {"Repositioning an established brand"}
              </div>
              <div className="creative-brand-strategy-row-4">
                <span className="creative-brand-strategy-shape-5"></span>
                {"Merging brands"}
              </div>
              <div className="creative-brand-strategy-row-4">
                <span className="creative-brand-strategy-shape-5"></span>
                {"Expanding a portfolio"}
              </div>
              <div className="creative-brand-strategy-row-4">
                <span className="creative-brand-strategy-shape-5"></span>
                {"Struggling to communicate a clear difference"}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="ui-container-section">
        <div className="creative-brand-strategy-grid-4">
          <div className="creative-brand-strategy-stack">
            <span className="ui-eyebrow-blue-5">{"BRAND STRATEGY"}</span>
            <h3 className="creative-brand-strategy-card-title-2">
              {"Defines the brand’s direction and meaning."}
            </h3>
            <p className="ui-body-copy-muted">
              {
                "Who you serve, what you offer that others don’t, and the story everyone in the business can tell."
              }
            </p>
          </div>
          <div className="creative-brand-strategy-stack-2">
            <span className="creative-brand-strategy-label-8">
              {"BRAND IDENTITY"}
            </span>
            <h3 className="creative-brand-strategy-card-title-2">
              {"Expresses that direction through visual and verbal systems."}
            </h3>
            <Link
              className="creative-brand-strategy-explore-brand-identity-link"
              href={"/creative/services/brand-identity"}
            >
              {"Explore Brand Identity →"}
            </Link>
          </div>
        </div>
      </section>
      <SelectedWork category="brand-strategy" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">04 — QUESTIONS</div>
          <h2>{"Brand strategy, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"What does a brand strategy include?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Depending on the engagement, it can include audience and competitor review, positioning, value proposition, brand promise, messaging and tone-of-voice direction."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"When should a business invest in brand strategy?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "It is especially useful when launching, entering a new market, repositioning, merging brands, expanding a portfolio or struggling to communicate a clear difference."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Is brand strategy different from brand identity?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. Strategy defines the brand’s direction and meaning; identity expresses that direction through visual and verbal systems."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/creative/services/brand-identity">
            <span>
              <small>{"BRANDING"}</small>
              <strong>{"Brand Identity"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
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
        </div>
      </nav>
      <section id="service-contact" className="service-cta">
        <div className="service-cta-inner">
          <div>
            <h2>
              {"Need clarity before your next brand or marketing investment?"}
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
