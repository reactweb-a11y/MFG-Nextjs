/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
export const metadata = {
  title: "Nonprofit & Public Sector Marketing | Awareness & Engagement",
  description:
    "Communicate purpose, build community awareness and support participation through accessible branding, campaigns and digital experiences.",
};

// Standalone static page. Content lives here; shared styling is imported by the root layout.
export default function NonprofitAndPublicSectorMarketingPage() {
  return (
    <>
      <div className="industry-content ui-stack-2">
        {/* HERO */}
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
                <span className="ui-text-dark">
                  Nonprofit &amp; Public Sector Marketing
                </span>
              </div>
              <div className="ui-block">
                <div className="ui-eyebrow-blue">
                  INDUSTRIES · NONPROFIT &amp; PUBLIC SECTOR MARKETING
                </div>
              </div>
              <h1 className="ui-page-title">
                Marketing that understands the people behind the{" "}
                <span className="ui-text-coral">decision.</span>
              </h1>
              <p className="ui-body-copy-muted-19">
                Nonprofits and public-sector organisations often need to
                communicate complex issues, build trust with diverse communities
                and make participation easier. Mind Frame develops clear,
                audience-aware communication that helps organisations explain
                their purpose, share information and encourage meaningful
                action.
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
            {/* Hero image — volunteers / community, free Unsplash licence */}
            <div className="ui-block-3">
              <div className="industry-nonprofit-and-public-sector-marketing-decoration">
                <div
                  role="img"
                  aria-label="Volunteers working together on a community project"
                  className="industry-nonprofit-and-public-sector-marketing-decoration-2"
                />
              </div>
            </div>
          </div>
        </section>
        {/* MARKET CONTEXT */}
        <section className="ui-section-dark">
          <div className="ui-container-section-64">
            <div className="ui-eyebrow-teal">01 — THE MARKET CONTEXT</div>
            <p className="ui-body-copy">
              Mind Frame develops clear, audience-aware communication that helps
              organisations explain their purpose, share information and
              encourage meaningful action.
            </p>
          </div>
        </section>
        {/* HOW WE HELP */}
        <section className="ui-container-section">
          <div className="ui-eyebrow-blue">02 — HOW WE HELP</div>
          <h2 className="ui-section-title">What matters in this market.</h2>
          <div className="ui-grid-adaptive">
            <div className="ui-stack">
              <span className="ui-eyebrow-muted">01</span>
              <h3 className="ui-card-title-3">Make the purpose clear</h3>
              <p className="ui-body-copy-muted">
                We translate the organisation&apos;s mission and programme
                priorities into messages that different audiences can understand
                and act on.
              </p>
            </div>
            <div className="ui-stack-12">
              <span className="ui-eyebrow-muted">02</span>
              <h3 className="ui-card-title-3">
                Design for access and inclusion
              </h3>
              <p className="ui-body-copy-muted">
                Digital and campaign experiences should consider readability,
                accessibility, language needs and the practical context of the
                communities being served.
              </p>
            </div>
            <div className="ui-stack-12-2">
              <span className="ui-eyebrow-muted">03</span>
              <h3 className="ui-card-title-3">
                Support awareness and participation
              </h3>
              <p className="ui-body-copy-muted">
                Campaigns can help communicate programmes, events, services,
                outreach and calls to action across digital and offline
                channels.
              </p>
            </div>
          </div>
        </section>
        {/* CAPABILITIES */}
        <section className="ui-container-section-64-2">
          <div>
            <div className="ui-eyebrow-blue">03 — RELEVANT CAPABILITIES</div>
            <h2 className="ui-section-title-2">
              The right mix for your business.
            </h2>
          </div>
          <div className="ui-grid-adaptive-10">
            <div className="ui-row-between-10">
              Brand and message strategy
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Accessible web design
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Public awareness campaigns
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Community outreach creative
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Social media
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Video
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Print and event communications
              <span className="ui-text">→</span>
            </div>
          </div>
        </section>
        {/* FAQ */}
        <section className="ui-container-section-64-3">
          <div>
            <div className="ui-eyebrow-blue">04 — QUESTIONS</div>
            <h2 className="ui-section-title-7">
              Nonprofit &amp; Public Sector Marketing, answered.
            </h2>
          </div>
          <div className="ui-grid-2">
            <details className="ui-details">
              <summary className="ui-row-between-16">
                What marketing challenges are common in nonprofit &amp; public
                sector?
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
        {/* CTA */}
        <section className="ui-section">
          <div className="ui-container">
            <div className="ui-decoration" />
            <div className="ui-decoration-yellow" />
            <div className="ui-decoration-blue" />
            <h2 className="ui-section-title-3">
              Tell us about your nonprofit &amp; public sector organisation and
              the audience you need to reach.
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
