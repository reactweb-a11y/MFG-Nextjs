/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
export const metadata = {
  title: "Real Estate Marketing Agency | Property Branding & Lead Generation",
  description:
    "Position property developments and real estate businesses with strategic branding, digital campaigns and lead-generation experiences.",
};

// Standalone static page. Content lives here; shared styling is imported by the root layout.
export default function RealEstateMarketingPage() {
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
                <span className="ui-text-dark">Real Estate Marketing</span>
              </div>
              <div className="ui-block">
                <div className="ui-eyebrow-blue">
                  INDUSTRIES · REAL ESTATE MARKETING
                </div>
              </div>
              <h1 className="ui-page-title">
                Marketing that understands the people behind the{" "}
                <span className="ui-text-coral">decision.</span>
              </h1>
              <p className="ui-body-copy-muted-19">
                Real estate decisions are high-consideration and
                information-rich. Buyers, tenants and investors need to
                understand location, proposition, lifestyle, specifications and
                the credibility of the developer or broker. Mind Frame helps
                real estate brands organise their story and create campaigns
                that guide prospects from discovery to enquiry.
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
                  src="/assets/industries/real-estate-1.jpg"
                  alt="Modern high-rise apartment building with balconies under a clear blue sky"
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
              Buyers, tenants and investors need to understand location,
              proposition, lifestyle, specifications and the credibility of the
              developer or broker.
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
                Give every development a clear proposition
              </h3>
              <p className="ui-body-copy-muted">
                We clarify the audience, location story, differentiators and
                reasons to consider the project, then translate them into a
                consistent campaign platform.
              </p>
            </div>
            <div className="ui-stack-12">
              <span className="ui-eyebrow-muted">02</span>
              <h3 className="ui-card-title-3">Make digital discovery useful</h3>
              <p className="ui-body-copy-muted">
                Project pages, landing pages, search visibility and campaign
                creative should help visitors find relevant information and take
                the next step.
              </p>
            </div>
            <div className="ui-stack-12-2">
              <span className="ui-eyebrow-muted">03</span>
              <h3 className="ui-card-title-3">
                Support the longer decision journey
              </h3>
              <p className="ui-body-copy-muted">
                Lead capture, follow-up communication and retargeting can
                support consideration over time, subject to consent and the
                client&apos;s sales process.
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
              Developer and brokerage branding
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Project identity
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Website and landing pages
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              SEO
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Paid search and social
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Lead-generation campaigns
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Email nurture
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Film and 3D visualisation
              <span className="ui-text">→</span>
            </div>
          </div>
        </section>
        <section className="ui-container-section-64-3">
          <div>
            <div className="ui-eyebrow-blue">04 — QUESTIONS</div>
            <h2 className="ui-section-title-7">
              Real Estate Marketing, answered.
            </h2>
          </div>
          <div className="ui-grid-2">
            <details className="ui-details">
              <summary className="ui-row-between-16">
                What marketing challenges are common in real estate?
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
              Tell us about your real estate organisation and the audience you
              need to reach.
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
