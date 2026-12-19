import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "Search Engine Marketing Agency | Paid Search & PPC | Mind Frame",
  description:
    "Reach people actively searching for your products and services. Mind Frame plans and manages paid search campaigns with clear goals and measurement.",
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
              <span aria-current="page">{"Search Engine Marketing"}</span>
            </nav>
            <div className="service-eyebrow service-eyebrow-dark">
              {"PERFORMANCE · SEARCH ENGINE MARKETING"}
            </div>
            <h1 className="service-title">
              {"Show up when intent is already in "}
              <span>{"motion."}</span>
            </h1>
            <p className="ui-body-copy-muted-19-2">
              {
                " Search engine marketing helps businesses reach people who are actively looking for a solution. Mind Frame plans paid search around business objectives, audience intent, relevant keywords, compelling ad messaging and landing-page experience. Campaign decisions should be informed by conversion quality and business value—not clicks alone."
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
              className="ui-image-cover-2"
              src={"/assets/creative-services/search-engine-marketing.jfif"}
              alt={
                "Laptop showing search and advertising performance analytics"
              }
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
            <h3 className="ui-card-title-5">
              {"Build the account around intent"}
            </h3>
            <p className="ui-body-copy-muted">
              {
                "We review the offer, target market, conversion goals and search landscape, then organise campaigns and keyword themes around relevant user intent."
              }
            </p>
          </div>
          <div className="ui-stack-12">
            <span className="ui-eyebrow-muted">{"02"}</span>
            <h3 className="ui-card-title-5">
              {"Write ads that answer the search"}
            </h3>
            <p className="ui-body-copy-muted">
              {
                "Ad copy should communicate the offer clearly, set accurate expectations and guide users toward a useful next step."
              }
            </p>
          </div>
          <div className="ui-stack-12-2">
            <span className="ui-eyebrow-muted">{"03"}</span>
            <h3 className="ui-card-title-5">
              {"Connect ads to landing pages"}
            </h3>
            <p className="ui-body-copy-muted">
              {
                "The landing page should continue the promise made in the ad. We review message match, page clarity, forms, mobile usability and conversion tracking."
              }
            </p>
          </div>
          <div className="ui-stack-12-3">
            <span className="ui-eyebrow-muted">{"04"}</span>
            <h3 className="ui-card-title-5">
              {"Optimise against meaningful outcomes "}
            </h3>
            <p className="ui-body-copy-muted">
              {
                "Performance reviews can examine search terms, spend, conversion actions, lead quality and opportunities to improve targeting or creative."
              }
            </p>
          </div>
        </div>
      </section>
      <SelectedWork category="search-engine-marketing" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"Search Engine Marketing, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"What is the difference between SEO and SEM?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "SEO focuses on earning organic search visibility. SEM commonly refers to paid search advertising, where advertisers pay to reach relevant searches."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Which platforms can paid search include?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Depending on audience and market, campaigns may use Google Ads, Microsoft Advertising and other relevant search placements."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Do you guarantee leads or a specific cost per lead?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "No responsible agency can guarantee a result independent of market conditions, offer, budget and website experience. Goals and measurement should be agreed before launch."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/creative/services/search-engine-optimization">
            <span>
              <small>{"PERFORMANCE"}</small>
              <strong>{"Search Engine Optimization"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/social-media-advertising">
            <span>
              <small>{"PERFORMANCE"}</small>
              <strong>{"Social Media Advertising"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/email-marketing">
            <span>
              <small>{"PERFORMANCE"}</small>
              <strong>{"Email Marketing"}</strong>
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
                "Want to capture more high-intent demand? Let's review your search opportunity."
              }
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
