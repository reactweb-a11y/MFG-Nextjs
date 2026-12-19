/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
export const metadata = {
  title: "FMCG Marketing Agency | Packaging, Branding & Campaigns",
  description:
    "Build consumer recognition and product preference through FMCG brand strategy, packaging, advertising and integrated campaigns.",
};

// Standalone static page. Content lives here; shared styling is imported by the root layout.
export default function FMCGMarketingPage() {
  return (
    <>
      <div className="industry-content ui-stack-2">
        <section className="ui-section-divider">
          <div className="ui-container-hero-grid">
            <div className="ui-stack-3">
              <div className="ui-row-center">
                <Link className="hover-dark ui-link-muted" href="/creative">
                  Creative Hub
                </Link>
                <span>/</span>
                <Link
                  className="hover-dark ui-link-muted"
                  href="/creative/industries/healthcare"
                >
                  Industries
                </Link>
                <span>/</span>
                <span className="ui-text-dark">FMCG Marketing</span>
              </div>
              <div className="ui-block">
                <div className="ui-eyebrow-blue">
                  INDUSTRIES · FMCG MARKETING
                </div>
              </div>
              <h1 className="ui-page-title">
                Marketing that understands the people behind the{" "}
                <span className="ui-text-coral">decision.</span>
              </h1>
              <p className="ui-body-copy-muted-19">
                FMCG brands operate in fast-moving environments where shelf
                visibility, distinctiveness, price, availability and habit all
                influence choice. Mind Frame helps brands create clear product
                stories and consistent communication across packaging, retail,
                digital and advertising touchpoints.
              </p>
              <div className="ui-row-wrap">
                <Link
                  className="hover-yellow-button ui-button-accent"
                  href="/creative/contact"
                >
                  Talk to our team →
                </Link>
                <Link
                  className="hover-outline-button ui-button-outline"
                  href="/creative/work"
                >
                  See the work
                </Link>
              </div>
            </div>
            <div className="ui-block-3">
              <div className="ui-decoration-5">
                <img
                  src="/assets/industries/fmcg-1.jpg"
                  alt="Wide view of stocked shelves with boxed products in a large storage space"
                  className="ui-image-cover"
                />
              </div>
            </div>
          </div>
        </section>
        <section className="ui-section-dark">
          <div className="ui-container-section-64">
            <div className="ui-eyebrow-teal">01 — THE MARKET CONTEXT</div>
            <p className="ui-body-copy">
              Mind Frame helps brands create clear product stories and
              consistent communication across packaging, retail, digital and
              advertising touchpoints.
            </p>
          </div>
        </section>
        <section className="ui-container-section">
          <div className="ui-eyebrow-blue">02 — HOW WE HELP</div>
          <h2 className="ui-section-title">What matters in this market.</h2>
          <div className="ui-grid-adaptive">
            <div className="ui-stack">
              <span className="ui-eyebrow-muted">01</span>
              <h3 className="ui-card-title-3">
                Stand out at the point of choice
              </h3>
              <p className="ui-body-copy-muted">
                We clarify the product proposition and visual hierarchy so
                consumers can quickly recognise the brand and understand the
                offer.
              </p>
            </div>
            <div className="ui-stack-12">
              <span className="ui-eyebrow-muted">02</span>
              <h3 className="ui-card-title-3">
                Create a consistent brand world
              </h3>
              <p className="ui-body-copy-muted">
                Packaging, campaign key visuals, product content and retail
                communication should work together while meeting format and
                production requirements.
              </p>
            </div>
            <div className="ui-stack-12-2">
              <span className="ui-eyebrow-muted">03</span>
              <h3 className="ui-card-title-3">
                Support launches and ongoing demand
              </h3>
              <p className="ui-body-copy-muted">
                Integrated campaigns can connect product launches, seasonal
                moments, digital media and retail activation around a coherent
                message.
              </p>
            </div>
          </div>
        </section>
        <section className="ui-container-section-64-2">
          <div>
            <div className="ui-eyebrow-blue">03 — RELEVANT CAPABILITIES</div>
            <h2 className="ui-section-title-2">
              The right mix for your business.
            </h2>
          </div>
          <div className="ui-grid-adaptive-10">
            <div className="ui-row-between-10">
              Brand positioning and identity
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Packaging design
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Product naming
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              TVCs and video
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Social campaigns
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Digital advertising
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Retail and point-of-sale creative
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Content marketing
              <span className="ui-text">→</span>
            </div>
          </div>
        </section>
        <section className="ui-container-section-64-3">
          <div>
            <div className="ui-eyebrow-blue">04 — QUESTIONS</div>
            <h2 className="ui-section-title-7">FMCG Marketing, answered.</h2>
          </div>
          <div className="ui-grid-2">
            <details className="ui-details">
              <summary className="ui-row-between-16">
                What marketing challenges are common in fmcg?
                <span className="ui-grid-3">+</span>
              </summary>
              <div className="ui-body-copy-muted-16">
                Challenges vary by organisation, audience and market. Common
                priorities include clear positioning, trust, discoverability,
                useful information and a well-designed path to enquiry or
                participation.
              </div>
            </details>
            <details className="ui-details">
              <summary className="ui-row-between-16">
                Which services can Mind Frame support?
                <span className="ui-grid-3">+</span>
              </summary>
              <div className="ui-body-copy-muted-16">
                The right mix may include brand strategy, creative, website and
                UX, SEO, paid media, content and production. The scope is shaped
                around the organisation&apos;s objectives.
              </div>
            </details>
            <details className="ui-details">
              <summary className="ui-row-between-16">
                How do you measure marketing effectiveness?
                <span className="ui-grid-3">+</span>
              </summary>
              <div className="ui-body-copy-muted-16">
                Measurement should reflect the goal—such as relevant reach,
                qualified enquiries, appointment requests, engagement,
                participation or sales—using tracking appropriate to the
                organisation.
              </div>
            </details>
          </div>
        </section>
        <section className="ui-section">
          <div className="ui-container">
            <div className="ui-decoration" />
            <div className="ui-decoration-yellow" />
            <div className="ui-decoration-blue" />
            <h2 className="ui-section-title-3">
              Tell us about your fmcg organisation and the audience you need to
              reach.
            </h2>
            <Link
              className="hover-dark-button ui-button-light"
              href="/creative/contact"
            >
              Start the conversation →
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
