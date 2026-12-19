/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
export const metadata = {
  title: "Startup & SMB Marketing Agency | Brand Strategy & Growth",
  description:
    "Build a clear brand and practical marketing foundation for startups and growing businesses with Mind Frame Global.",
};

// Standalone static page. Content lives here; shared styling is imported by the root layout.
export default function StartupsAndSMBsMarketingPage() {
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
                <span className="ui-text-dark">
                  Startups &amp; SMBs Marketing
                </span>
              </div>
              <div className="ui-block">
                <div className="ui-eyebrow-blue">
                  INDUSTRIES · STARTUPS &amp; SMBS MARKETING
                </div>
              </div>
              <h1 className="ui-page-title">
                Marketing that understands the people behind the{" "}
                <span className="ui-text-coral">decision.</span>
              </h1>
              <p className="ui-body-copy-muted-19">
                Startups and small businesses need to make choices with limited
                time, budget and resources. They need a clear proposition, a
                credible brand and a focused route to market. Mind Frame helps
                growing businesses prioritise the foundations—positioning,
                identity, website and demand generation—before expanding into a
                broader programme.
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
                  src="/assets/industries/start-up-1.jfif"
                  alt="Young professionals brainstorming with laptops and tablets in a modern office"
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
              They need a clear proposition, a credible brand and a focused
              route to market.
            </p>
          </div>
        </section>
        <section className="ui-container-section">
          <div className="ui-eyebrow-blue">02 — HOW WE HELP</div>
          <h2 className="ui-section-title">What matters in this market.</h2>
          <div className="ui-grid-adaptive">
            <div className="ui-stack">
              <span className="ui-eyebrow-muted">01</span>
              <h3 className="ui-card-title-3">Get the fundamentals right</h3>
              <p className="ui-body-copy-muted">
                We clarify the offer, audience, competitive context and most
                important next business objective before recommending activity.
              </p>
            </div>
            <div className="ui-stack-12">
              <span className="ui-eyebrow-muted">02</span>
              <h3 className="ui-card-title-3">Build a brand that can grow</h3>
              <p className="ui-body-copy-muted">
                Identity, messaging and a useful digital presence create a
                foundation that can evolve as the business develops.
              </p>
            </div>
            <div className="ui-stack-12-2">
              <span className="ui-eyebrow-muted">03</span>
              <h3 className="ui-card-title-3">Prioritise the next best move</h3>
              <p className="ui-body-copy-muted">
                Marketing plans should match the stage of the business,
                available resources and evidence from the market. We help define
                a practical sequence rather than an unnecessary list of
                channels.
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
              Brand strategy and identity
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Logo and guidelines
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Website and UX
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
              Content
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Email
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Launch campaigns
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Growth planning
              <span className="ui-text">→</span>
            </div>
          </div>
        </section>
        <section className="ui-container-section-64-3">
          <div>
            <div className="ui-eyebrow-blue">04 — QUESTIONS</div>
            <h2 className="ui-section-title-7">
              Startups &amp; SMBs Marketing, answered.
            </h2>
          </div>
          <div className="ui-grid-2">
            <details className="ui-details">
              <summary className="ui-row-between-16">
                What marketing challenges are common in startups &amp; smbs?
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
              Tell us about your startups &amp; smbs organisation and the
              audience you need to reach.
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
