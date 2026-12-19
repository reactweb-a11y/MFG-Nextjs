/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
export const metadata = {
  title: "Food & Beverage Marketing Agency | Brand, Creative & Campaigns",
  description:
    "Build appetite and brand preference through food and beverage branding, packaging, campaigns and digital marketing from Mind Frame Global.",
};

// Standalone static page. Content lives here; shared styling is imported by the root layout.
export default function FoodAndBeverageMarketingPage() {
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
                  Food &amp; Beverage Marketing
                </span>
              </div>
              <div className="ui-block">
                <div className="ui-eyebrow-blue">
                  INDUSTRIES · FOOD &amp; BEVERAGE MARKETING
                </div>
              </div>
              <h1 className="ui-page-title">
                Marketing that understands the people behind the{" "}
                <span className="ui-text-coral">decision.</span>
              </h1>
              <p className="ui-body-copy-muted-19">
                Food and beverage choices are shaped by appetite, habit,
                convenience, price, culture and visual appeal. Brands need to
                stand out quickly while making the product, experience and
                reason to choose clear. Mind Frame connects brand identity,
                campaign creative and digital communication to help food
                businesses build recognition and encourage trial and repeat
                engagement.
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
                  src="/assets/industries/food-1.jpg"
                  alt="Restaurant staff and patrons interacting in a lively dining space"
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
              Brands need to stand out quickly while making the product,
              experience and reason to choose clear.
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
                Make the offer instantly understood
              </h3>
              <p className="ui-body-copy-muted">
                We develop product and brand communication that highlights the
                most relevant reasons to choose, from ingredients and experience
                to convenience and occasion.
              </p>
            </div>
            <div className="ui-stack-12">
              <span className="ui-eyebrow-muted">02</span>
              <h3 className="ui-card-title-3">Bring the brand to life</h3>
              <p className="ui-body-copy-muted">
                Packaging, menus, photography direction, social content, video
                and in-store communication can work together as a recognisable
                brand system.
              </p>
            </div>
            <div className="ui-stack-12-2">
              <span className="ui-eyebrow-muted">03</span>
              <h3 className="ui-card-title-3">Connect campaigns to action</h3>
              <p className="ui-body-copy-muted">
                Digital campaigns, local discovery and promotional communication
                can support store visits, orders, launches and seasonal
                activity.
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
              Restaurant and food brand identity
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Packaging and menu design
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Campaign ideation
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Social media creative
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Paid social
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Local search
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Video and TVC production
              <span className="ui-text">→</span>
            </div>
            <div className="ui-row-between-10">
              Print and outdoor
              <span className="ui-text">→</span>
            </div>
          </div>
        </section>
        <section className="ui-container-section-64-3">
          <div>
            <div className="ui-eyebrow-blue">04 — QUESTIONS</div>
            <h2 className="ui-section-title-7">
              Food &amp; Beverage Marketing, answered.
            </h2>
          </div>
          <div className="ui-grid-2">
            <details className="ui-details">
              <summary className="ui-row-between-16">
                What marketing challenges are common in food &amp; beverage?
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
              Tell us about your food &amp; beverage organisation and the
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
