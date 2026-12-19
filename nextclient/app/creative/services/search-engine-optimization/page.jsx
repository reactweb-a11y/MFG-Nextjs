import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "SEO Agency | Technical, Local & Content SEO | Mind Frame Global",
  description:
    "Improve organic search visibility with technical SEO, useful content, on-page optimisation and local search foundations from Mind Frame Global.",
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
              <span aria-current="page">{"Search Engine Optimization"}</span>
            </nav>
            <div className="service-eyebrow">
              {"PERFORMANCE · SEARCH ENGINE OPTIMIZATION"}
            </div>
            <h1 className="service-title">
              {"Build search visibility that compounds over "}
              <span>{"time."}</span>
            </h1>
          </div>
          <div>
            <p className="ui-body-copy-muted-18-2">
              {
                "Search engine optimisation helps people discover useful, relevant pages when they search for products, services and answers. Mind Frame approaches SEO as a connected discipline: technical accessibility, clear site architecture, search-intent-led content and a credible brand presence. The objective is not simply more traffic, but better discovery by audiences who may need what the business offers."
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
            className="ui-image-cover-3"
            src={"/assets/creative-services/seo-1.jpg"}
            alt={"Laptop showing website traffic and search analytics"}
          />
        </div>
      </section>
      <section className="ui-container-48">
        <div className="ui-row-center-2">
          <div className="ui-block-5">
            <div className="ui-eyebrow-blue">{"01"}</div>
            <h2 className="ui-section-title-9">
              {"Understand the search opportunity"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "We review the website, target markets, service priorities, search intent, competitors and existing organic performance to identify practical opportunities."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/seo-2.jpg"}
              alt={
                "Business analysis with charts and a laptop, reviewing the search opportunity"
              }
              loading={"lazy"}
            />
          </div>
        </div>
        <div className="ui-row-center-3">
          <div className="ui-block-5">
            <div className="ui-eyebrow-coral">{"02"}</div>
            <h2 className="ui-section-title-9">
              {"Make the website easier to understand"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "Technical and on-page work can address crawlability, indexation, site structure, page titles, headings, internal links, page experience and content clarity."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/seo-3.jpg"}
              alt={
                "Laptop with website code, representing technical and on-page SEO"
              }
              loading={"lazy"}
            />
          </div>
        </div>
        <div className="ui-row-center-2">
          <div className="ui-block-5">
            <div className="ui-eyebrow-2">{"03"}</div>
            <h2 className="ui-section-title-9">
              {"Create content that satisfies intent"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "We develop or improve service pages, industry pages, FAQs and supporting resources that answer real customer questions and demonstrate relevant expertise."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/seo-4.jpg"}
              alt={"Person writing and planning content in a notebook"}
              loading={"lazy"}
            />
          </div>
        </div>
        <div className="ui-row-center-3">
          <div className="ui-block-5">
            <div className="ui-eyebrow-teal">{"04"}</div>
            <h2 className="ui-section-title-9">
              {"Strengthen local discovery"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "Where the business has a genuine local presence, local SEO can include location pages, accurate business information, Google Business Profile improvements and location-relevant content."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/seo-5.jpg"}
              alt={"Map used to find local places, representing local search"}
              loading={"lazy"}
            />
          </div>
        </div>
        <div className="ui-row-center-2">
          <div className="ui-block-5">
            <div className="ui-eyebrow-blue">{"05"}</div>
            <h2 className="ui-section-title-9">
              {"Measure quality, not just volume"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "Reporting should consider visibility, relevant organic visits, engagement, enquiries and the contribution of organic search to business goals."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/seo-6.jpg"}
              alt={
                "Performance dashboard with charts, representing SEO reporting"
              }
              loading={"lazy"}
            />
          </div>
        </div>
      </section>
      <SelectedWork category="search-engine-optimization" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"Search Engine Optimization, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"How long does SEO take to work?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "SEO is a sustained programme. Timing depends on competition, site condition, content quality, authority, market and the work required. Early technical improvements may be visible sooner than competitive ranking gains."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Do you provide local SEO?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. Local SEO can be included for locations where the business has a legitimate presence and can serve customers."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can SEO guarantee first-page rankings?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "No. Search rankings are determined by search engines and competition. A responsible programme focuses on improving relevance, technical quality and usefulness rather than guaranteeing positions."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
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
          <Link href="/creative/services/content-marketing">
            <span>
              <small>{"PERFORMANCE"}</small>
              <strong>{"Content Marketing"}</strong>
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
              {"Want a clearer organic search strategy? Request an SEO review."}
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
