/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
export const metadata = {
  title: "Dental Marketing Agency | Practice Branding & Local SEO",
  description:
    "Help dental practices improve local discovery and patient enquiries through clear branding, useful websites and focused digital marketing.",
};

// Standalone static page. Content lives here; shared styling is imported by the root layout.
export default function DentalMarketingPage() {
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
                <span className="ui-text-dark">Dental Marketing</span>
              </div>
              <div className="ui-block">
                <div className="ui-eyebrow-blue">
                  INDUSTRIES · DENTAL MARKETING
                </div>
              </div>
              <h1 className="ui-page-title">
                Marketing that understands the people behind the{" "}
                <span className="ui-text-coral">decision.</span>
              </h1>
              <p className="ui-body-copy-muted-19">
                Dental practices compete in local markets where reputation,
                convenience, trust and service clarity influence choice.
                Prospective patients often search for specific treatments,
                compare nearby providers and look for practical information
                before booking. Mind Frame connects practice positioning, local
                search and digital communication to support that decision
                journey.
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
                  src="/assets/industries/dental-1.jpg"
                  alt="Dentist and patient smiling during a dental checkup"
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
              Prospective patients often search for specific treatments, compare
              nearby providers and look for practical information before
              booking.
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
                Be visible in the local decision moment
              </h3>
              <p className="ui-body-copy-muted">
                We organise service and location information so prospective
                patients can understand what the practice offers and where it
                serves.
              </p>
            </div>
            <div className="ui-stack-12">
              <span className="ui-eyebrow-muted">02</span>
              <h3 className="ui-card-title-3">
                Build confidence before the first visit
              </h3>
              <p className="ui-body-copy-muted">
                A clear website, helpful treatment information, accessible
                contact details and consistent brand presentation can reduce
                uncertainty for new patients.
              </p>
            </div>
            <div className="ui-stack-12-2">
              <span className="ui-eyebrow-muted">03</span>
              <h3 className="ui-card-title-3">Connect discovery to enquiry</h3>
              <p className="ui-body-copy-muted">
                Local SEO, paid search, landing pages and conversion-focused
                calls to action can support appointment enquiries. Performance
                should be evaluated with lead quality and practice capacity in
                mind.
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
              Practice branding and messaging
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Website and treatment pages
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Local SEO
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Paid search
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Social advertising
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Patient education content
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Campaign design
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Enquiry journey optimisation
              <span className="ui-text">→</span>
            </div>
          </div>
        </section>
        <section className="ui-container-section-64-3">
          <div>
            <div className="ui-eyebrow-blue">04 — QUESTIONS</div>
            <h2 className="ui-section-title-7">Dental Marketing, answered.</h2>
          </div>
          <div className="ui-grid-2">
            <details className="ui-details">
              <summary className="ui-row-between-16">
                What marketing challenges are common in dental?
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
              Tell us about your dental organisation and the audience you need
              to reach.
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
