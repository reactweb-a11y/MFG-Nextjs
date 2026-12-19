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
      <section
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          width: "100%",
          padding: "clamp(40px,6vw,64px) clamp(18px,4vw,32px) 0",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,480px),1fr))",
            gap: "24px 56px",
            alignItems: "end",
          }}
        >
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
            <p
              style={{
                fontSize: "18px",
                lineHeight: 1.6,
                color: "#4A5565",
                margin: 0,
                maxWidth: "560px",
              }}
            >
              {
                "Search engine optimisation helps people discover useful, relevant pages when they search for products, services and answers. Mind Frame approaches SEO as a connected discipline: technical accessibility, clear site architecture, search-intent-led content and a credible brand presence. The objective is not simply more traffic, but better discovery by audiences who may need what the business offers."
              }
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                marginTop: "28px",
              }}
            >
              <Link
                style={{
                  padding: "17px 24px",
                  background: "#FFC400",
                  color: "#0B1220",
                  borderRadius: "6px",
                  fontWeight: 600,
                  fontSize: "16px",
                  boxShadow: "0 8px 24px rgba(255,196,0,.3)",
                }}
                href={"/creative/contact"}
              >
                {"Talk to our team →"}
              </Link>
              <Link
                style={{
                  padding: "17px 22px",
                  border: "1.5px solid #C9C4B8",
                  color: "#0A1626",
                  borderRadius: "6px",
                  fontWeight: 600,
                  fontSize: "16px",
                }}
                href={"/creative/work"}
              >
                {"See the work"}
              </Link>
            </div>
          </div>
        </div>
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            aspectRatio: "21/9",
            marginTop: "clamp(36px,5vw,56px)",
            borderRadius: "18px",
            background: "#E8E5DD",
            border: "1px solid #DDD9CF",
          }}
        >
          <img
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 40%",
              display: "block",
            }}
            src={"/assets/creative-services/seo-1.jpg"}
            alt={"Laptop showing website traffic and search analytics"}
          />
        </div>
      </section>
      <section
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          width: "100%",
          padding: "clamp(48px,6vw,80px) clamp(18px,4vw,32px) 0",
          display: "grid",
          gap: "clamp(40px,5vw,64px)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "28px 56px",
            alignItems: "center",
            flexDirection: "row",
          }}
        >
          <div style={{ flex: "1 1 380px", minWidth: 0 }}>
            <div
              style={{
                font: "500 12.5px 'IBM Plex Mono'",
                letterSpacing: ".08em",
                color: "#0D5BD7",
              }}
            >
              {"01"}
            </div>
            <h2
              style={{
                font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'",
                letterSpacing: "-.03em",
                margin: "12px 0 16px",
              }}
            >
              {"Understand the search opportunity"}
            </h2>
            <p
              style={{
                fontSize: "17px",
                lineHeight: 1.65,
                color: "#4A5565",
                margin: 0,
                maxWidth: "560px",
              }}
            >
              {
                "We review the website, target markets, service priorities, search intent, competitors and existing organic performance to identify practical opportunities."
              }
            </p>
          </div>
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              flex: "1 1 380px",
              aspectRatio: "4/3",
              borderRadius: "14px",
              background: "#E8E5DD",
              border: "1px solid #DDD9CF",
            }}
          >
            <img
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
              src={"/assets/creative-services/seo-2.jpg"}
              alt={
                "Business analysis with charts and a laptop, reviewing the search opportunity"
              }
              loading={"lazy"}
            />
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "28px 56px",
            alignItems: "center",
            flexDirection: "row-reverse",
          }}
        >
          <div style={{ flex: "1 1 380px", minWidth: 0 }}>
            <div
              style={{
                font: "500 12.5px 'IBM Plex Mono'",
                letterSpacing: ".08em",
                color: "#FF5A4D",
              }}
            >
              {"02"}
            </div>
            <h2
              style={{
                font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'",
                letterSpacing: "-.03em",
                margin: "12px 0 16px",
              }}
            >
              {"Make the website easier to understand"}
            </h2>
            <p
              style={{
                fontSize: "17px",
                lineHeight: 1.65,
                color: "#4A5565",
                margin: 0,
                maxWidth: "560px",
              }}
            >
              {
                "Technical and on-page work can address crawlability, indexation, site structure, page titles, headings, internal links, page experience and content clarity."
              }
            </p>
          </div>
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              flex: "1 1 380px",
              aspectRatio: "4/3",
              borderRadius: "14px",
              background: "#E8E5DD",
              border: "1px solid #DDD9CF",
            }}
          >
            <img
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
              src={"/assets/creative-services/seo-3.jpg"}
              alt={
                "Laptop with website code, representing technical and on-page SEO"
              }
              loading={"lazy"}
            />
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "28px 56px",
            alignItems: "center",
            flexDirection: "row",
          }}
        >
          <div style={{ flex: "1 1 380px", minWidth: 0 }}>
            <div
              style={{
                font: "500 12.5px 'IBM Plex Mono'",
                letterSpacing: ".08em",
                color: "#B88A00",
              }}
            >
              {"03"}
            </div>
            <h2
              style={{
                font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'",
                letterSpacing: "-.03em",
                margin: "12px 0 16px",
              }}
            >
              {"Create content that satisfies intent"}
            </h2>
            <p
              style={{
                fontSize: "17px",
                lineHeight: 1.65,
                color: "#4A5565",
                margin: 0,
                maxWidth: "560px",
              }}
            >
              {
                "We develop or improve service pages, industry pages, FAQs and supporting resources that answer real customer questions and demonstrate relevant expertise."
              }
            </p>
          </div>
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              flex: "1 1 380px",
              aspectRatio: "4/3",
              borderRadius: "14px",
              background: "#E8E5DD",
              border: "1px solid #DDD9CF",
            }}
          >
            <img
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
              src={"/assets/creative-services/seo-4.jpg"}
              alt={"Person writing and planning content in a notebook"}
              loading={"lazy"}
            />
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "28px 56px",
            alignItems: "center",
            flexDirection: "row-reverse",
          }}
        >
          <div style={{ flex: "1 1 380px", minWidth: 0 }}>
            <div
              style={{
                font: "500 12.5px 'IBM Plex Mono'",
                letterSpacing: ".08em",
                color: "#00BFA6",
              }}
            >
              {"04"}
            </div>
            <h2
              style={{
                font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'",
                letterSpacing: "-.03em",
                margin: "12px 0 16px",
              }}
            >
              {"Strengthen local discovery"}
            </h2>
            <p
              style={{
                fontSize: "17px",
                lineHeight: 1.65,
                color: "#4A5565",
                margin: 0,
                maxWidth: "560px",
              }}
            >
              {
                "Where the business has a genuine local presence, local SEO can include location pages, accurate business information, Google Business Profile improvements and location-relevant content."
              }
            </p>
          </div>
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              flex: "1 1 380px",
              aspectRatio: "4/3",
              borderRadius: "14px",
              background: "#E8E5DD",
              border: "1px solid #DDD9CF",
            }}
          >
            <img
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
              src={"/assets/creative-services/seo-5.jpg"}
              alt={"Map used to find local places, representing local search"}
              loading={"lazy"}
            />
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "28px 56px",
            alignItems: "center",
            flexDirection: "row",
          }}
        >
          <div style={{ flex: "1 1 380px", minWidth: 0 }}>
            <div
              style={{
                font: "500 12.5px 'IBM Plex Mono'",
                letterSpacing: ".08em",
                color: "#0D5BD7",
              }}
            >
              {"05"}
            </div>
            <h2
              style={{
                font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'",
                letterSpacing: "-.03em",
                margin: "12px 0 16px",
              }}
            >
              {"Measure quality, not just volume"}
            </h2>
            <p
              style={{
                fontSize: "17px",
                lineHeight: 1.65,
                color: "#4A5565",
                margin: 0,
                maxWidth: "560px",
              }}
            >
              {
                "Reporting should consider visibility, relevant organic visits, engagement, enquiries and the contribution of organic search to business goals."
              }
            </p>
          </div>
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              flex: "1 1 380px",
              aspectRatio: "4/3",
              borderRadius: "14px",
              background: "#E8E5DD",
              border: "1px solid #DDD9CF",
            }}
          >
            <img
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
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
