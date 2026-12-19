import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "Brand Identity Design Agency | Visual & Verbal Identity",
  description:
    "Build a coherent brand identity with Mind Frame Global. We translate positioning into visual and verbal systems for consistent customer experiences.",
};
export default function Page() {
  return (
    <main>
      <section className="ui-section-divider">
        <div className="ui-container-hero-grid-40-2">
          <div>
            <nav aria-label="Breadcrumb" className="service-breadcrumb">
              <Link href="/creative">Creative Hub</Link>
              <span>/</span>
              <Link href="/creative/services">{"Services"}</Link>
              <span>/</span>
              <span aria-current="page">{"Brand Identity"}</span>
            </nav>
            <div className="service-eyebrow">{"BRANDING · BRAND IDENTITY"}</div>
            <h1 className="service-title">
              {"Turn your brand strategy into an identity people "}
              <span>{"recognise."}</span>
            </h1>
            <p className="ui-body-copy-muted-19">
              {
                " Brand identity is how a business becomes recognisable across the moments that matter. Mind Frame develops visual and verbal identity systems that express the brand's positioning and personality while giving teams a consistent way to communicate. The identity is designed to work across the real environments where customers encounter the business."
              }
            </p>
            <div className="ui-row-wrap">
              <Link className="ui-button-accent" href={"/creative/contact"}>
                {"Talk to our team →"}
              </Link>
              <Link className="ui-button-outline" href={"/creative/work"}>
                {"See the work"}
              </Link>
            </div>
          </div>
          <div className="ui-block-4">
            <div className="ui-decoration-dark-66">
              <span className="ui-label-3">
                {"Translate strategy into expression"}
              </span>
              <span className="ui-eyebrow">{"01"}</span>
            </div>
            <div className="ui-decoration-blue-66">
              <span className="ui-label-3">{"Build the identity system"}</span>
              <span className="ui-eyebrow">{"02"}</span>
            </div>
            <div className="ui-decoration-coral-66">
              <span className="ui-label-3">
                {"Test across real touchpoints"}
              </span>
              <span className="ui-eyebrow">{"03"}</span>
            </div>
            <div className="ui-decoration-yellow-66">
              <span className="ui-label-3">{"Prepare teams to use it"}</span>
              <span className="ui-eyebrow">{"04"}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="ui-section-white">
        <div className="ui-container-section-64">
          <div className="ui-eyebrow-blue">{"01 — HOW WE APPROACH IT"}</div>
          <h2 className="ui-section-title">
            {" From understanding to a result your teams can use."}
          </h2>
          <div className="ui-grid-5">
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="ui-label-blue">{"01"}</span>
                <h3 className="ui-card-title-4">
                  {"Translate strategy into expression"}
                </h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "We use the brand's positioning, audience and personality to establish the creative direction, visual language and verbal principles."
                }
              </div>
            </div>
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="ui-label-coral">{"02"}</span>
                <h3 className="ui-card-title-4">
                  {"Build the identity system"}
                </h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "Depending on the brief, the system can include logo, colour palette, typography, graphic devices, imagery direction, iconography, layout principles and tone of voice."
                }
              </div>
            </div>
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="ui-label-4">{"03"}</span>
                <h3 className="ui-card-title-4">
                  {"Test across real touchpoints"}
                </h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "We explore how the identity works across digital channels, presentations, social media, packaging, signage and other relevant applications."
                }
              </div>
            </div>
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="ui-label-teal">{"04"}</span>
                <h3 className="ui-card-title-4">{"Prepare teams to use it"}</h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "The final handover can include master assets, templates and practical guidance to help internal teams and partners apply the identity consistently."
                }
              </div>
            </div>
          </div>
        </div>
      </section>
      <SelectedWork category="brand-identity" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"Brand Identity, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"What is included in a brand identity project?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "The scope may include logo, colours, typography, graphic elements, imagery direction, tone of voice and selected applications, based on the agreed brief."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can you refresh an existing identity?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. We can evolve an existing identity while retaining valuable recognition, or develop a more substantial rebrand when the business needs a new direction."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Do you provide brand guidelines?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Guidelines can be included to explain how the identity should be applied across key channels and materials."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/creative/services/brand-guidelines">
            <span>
              <small>{"BRANDING"}</small>
              <strong>{"Brand Guidelines"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/brand-architecture">
            <span>
              <small>{"BRANDING"}</small>
              <strong>{"Brand Architecture"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/campaign-ideation">
            <span>
              <small>{"BRANDING"}</small>
              <strong>{"Campaign Ideation"}</strong>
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
                "Ready for an identity that reflects where your business is going? Let's build it."
              }
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
