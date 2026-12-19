/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
export const metadata = {
  title: "Healthcare Marketing Agency | Branding & Patient Engagement",
  description:
    "Build trust and improve patient discovery with healthcare branding, digital marketing and compliant communications from Mind Frame Global.",
};

// Standalone static page. Content lives here; shared styling is imported by the root layout.
export default function HealthcarePage() {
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
                <Link className="hover-dark ui-link-muted" href="/creative">
                  Industries
                </Link>
                <span>/</span>
                <span className="ui-text-dark">Healthcare</span>
              </div>
              <div className="ui-block">
                <div className="ui-eyebrow-blue">
                  INDUSTRIES · HEALTHCARE &amp; LIFE SCIENCES
                </div>
              </div>
              <h1 className="industry-healthcare-page-title">
                Marketing that understands the{" "}
                <span className="ui-text-coral">people</span> behind the
                decision.
              </h1>
              <p className="ui-body-copy-muted-19-3">
                Healthcare brands must communicate with clarity, credibility and
                care. Mind Frame helps healthcare organisations build consistent
                identities, explain services clearly and create digital journeys
                that make relevant information easier to find.
              </p>
              <div className="ui-row-wrap">
                <Link
                  className="hover-yellow-button ui-button-accent"
                  href="/creative/contact"
                >
                  Talk to our healthcare team →
                </Link>
                <Link
                  className="hover-outline-button ui-button-outline"
                  href="/creative/work"
                >
                  Relevant work
                </Link>
              </div>
            </div>
            <div className="industry-healthcare-block-2">
              <div className="ui-decoration-5">
                <img
                  src="/assets/industries/healthcare-1.jpg"
                  alt="Doctor with a stethoscope examining a smiling patient"
                  className="ui-image-cover"
                />
              </div>
              <div className="industry-healthcare-decoration-2">
                <div className="industry-healthcare-eyebrow-2">
                  WHO WE SPEAK TO
                </div>
                <div className="industry-healthcare-text">
                  Patients · Caregivers · Clinicians · Referral audiences
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="ui-section-dark">
          <div className="ui-container-section-64">
            <div className="ui-eyebrow-teal">01 — THE MARKET CONTEXT</div>
            <p className="industry-healthcare-paragraph-2">
              Patients and caregivers often research providers, compare options
              and look for reassurance{" "}
              <span className="ui-text-yellow">before taking action.</span>
            </p>
            <div className="industry-healthcare-grid">
              <div className="industry-healthcare-stack-2">
                <div className="industry-healthcare-row-3">
                  <span className="industry-healthcare-shape" />
                  <span className="industry-healthcare-label">STAGE 01</span>
                </div>
                <div className="ui-body-copy-2">Research</div>
                <div className="industry-healthcare-text-3">
                  Looking for providers and information
                </div>
              </div>
              <div className="industry-healthcare-stack-2">
                <div className="industry-healthcare-row-3">
                  <span className="industry-healthcare-shape-2" />
                  <span className="industry-healthcare-label">STAGE 02</span>
                </div>
                <div className="ui-body-copy-2">Compare</div>
                <div className="industry-healthcare-text-3">
                  Weighing options, credentials and reviews
                </div>
              </div>
              <div className="industry-healthcare-stack-2">
                <div className="industry-healthcare-row-3">
                  <span className="industry-healthcare-shape-3" />
                  <span className="industry-healthcare-label">STAGE 03</span>
                </div>
                <div className="ui-body-copy-2">Seek reassurance</div>
                <div className="industry-healthcare-text-3">
                  Checking clarity, care and credibility
                </div>
              </div>
              <div className="industry-healthcare-stack-2">
                <div className="industry-healthcare-row-3">
                  <span className="industry-healthcare-shape-4" />
                  <span className="industry-healthcare-label">STAGE 04</span>
                </div>
                <div className="ui-body-copy-2">Take action</div>
                <div className="industry-healthcare-text-3">
                  Enquiring, booking or referring
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="ui-container-section">
          <div className="ui-eyebrow-blue">02 — HOW WE HELP</div>
          <h2 className="ui-section-title">
            Clarity, trust and an easy next step.
          </h2>
          <div className="industry-healthcare-grid-2">
            <div className="industry-healthcare-stack-3">
              <span className="ui-eyebrow-muted">01</span>
              <h3 className="industry-healthcare-card-title">
                Patient-first communication
              </h3>
              <p className="ui-body-copy-muted">
                We shape messaging around the needs of patients, caregivers,
                clinicians and referral audiences. Content should be clear,
                accessible and reviewed for clinical and regulatory accuracy by
                the client’s qualified teams.
              </p>
            </div>
            <div className="industry-healthcare-stack-4">
              <span className="ui-eyebrow-muted">02</span>
              <h3 className="industry-healthcare-card-title">
                Brand trust across touchpoints
              </h3>
              <p className="ui-body-copy-muted">
                From identity and website experience to educational content and
                campaigns, we help create a consistent experience that reflects
                the organisation’s standards and values.
              </p>
            </div>
            <div className="industry-healthcare-stack-5">
              <span className="ui-eyebrow-muted">03</span>
              <h3 className="industry-healthcare-card-title">
                Discovery and appointment journeys
              </h3>
              <p className="ui-body-copy-muted">
                Search visibility, local information, landing pages and
                carefully planned campaigns can help people find the right
                service and understand the next step.
              </p>
            </div>
          </div>
        </section>
        <section className="ui-container-section">
          <div className="industry-healthcare-grid-3">
            <div>
              <div className="ui-eyebrow-blue">03 — RELEVANT CAPABILITIES</div>
              <h2 className="ui-section-title-2">
                The right mix for your organisation.
              </h2>
              <p className="industry-healthcare-paragraph-4">
                The scope is shaped around the organisation’s objectives, and
                measurement reflects the goal: relevant reach, qualified
                enquiries, appointment requests, engagement or participation.
              </p>
            </div>
            <div className="ui-grid-adaptive-10">
              <div className="industry-healthcare-row-4">
                Provider &amp; health-system branding
                <span className="ui-text">→</span>
              </div>
              <div className="industry-healthcare-row-4">
                Clinic &amp; service-line branding
                <span className="ui-text">→</span>
              </div>
              <div className="industry-healthcare-row-4">
                Website &amp; UX
                <span className="ui-text">→</span>
              </div>
              <div className="industry-healthcare-row-4">
                Local SEO
                <span className="ui-text">→</span>
              </div>
              <div className="industry-healthcare-row-4">
                Content strategy
                <span className="ui-text">→</span>
              </div>
              <div className="industry-healthcare-row-4">
                Paid search &amp; social
                <span className="ui-text">→</span>
              </div>
              <div className="industry-healthcare-row-4">
                Campaign creative
                <span className="ui-text">→</span>
              </div>
              <div className="industry-healthcare-row-4">
                Video &amp; patient education
                <span className="ui-text">→</span>
              </div>
            </div>
          </div>
          <div className="industry-healthcare-row-5">
            <span className="industry-healthcare-label-3">✓</span>
            <div className="industry-healthcare-text-4">
              <b className="ui-text-white">Reviewed by your experts.</b>{" "}
              Healthcare content should be checked for clinical and regulatory
              accuracy by your organisation’s qualified teams before it is
              published.
            </div>
          </div>
        </section>
        <section className="industry-healthcare-healthcare-marketing-answered-section">
          <div className="industry-healthcare-grid-5">
            <div>
              <div className="ui-eyebrow-blue">04 — QUESTIONS</div>
              <h2 className="industry-healthcare-section-title-3">
                Healthcare marketing, answered.
              </h2>
            </div>
            <div className="ui-grid-2">
              <details className="ui-details">
                <summary className="ui-row-between-16">
                  What marketing challenges are common in healthcare?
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
                  The right mix may include brand strategy, creative, website
                  and UX, SEO, paid media, content and production. The scope is
                  shaped around the organisation’s objectives.
                </div>
              </details>
              <details className="ui-details">
                <summary className="ui-row-between-16">
                  How do you measure marketing effectiveness?
                  <span className="ui-grid-3">+</span>
                </summary>
                <div className="ui-body-copy-muted-16">
                  Measurement should reflect the goal, such as relevant reach,
                  qualified enquiries, appointment requests, engagement,
                  participation or sales, using tracking appropriate to the
                  organisation.
                </div>
              </details>
            </div>
          </div>
        </section>
        <section className="ui-section">
          <div className="ui-container">
            <div className="ui-decoration" />
            <div className="ui-decoration-yellow" />
            <div className="ui-decoration-blue" />
            <h2 className="ui-section-title-3">
              Tell us about your healthcare organisation and the audience you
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
