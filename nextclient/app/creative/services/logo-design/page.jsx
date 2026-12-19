import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "Logo Design Agency | Custom Logo Systems | Mind Frame Global",
  description:
    "Build a distinctive logo system with Mind Frame Global. We design memorable, versatile brand marks supported by practical usage rules and production-ready assets.",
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
              <span aria-current="page">{"Logo Design"}</span>
            </nav>
            <div className="service-eyebrow">{"CREATIVE · LOGO DESIGN"}</div>
            <h1 className="service-title">
              {"Make your first impression unmistakably "}
              <span>{"yours."}</span>
            </h1>
            <p className="ui-body-copy-muted-19">
              {
                "A logo is often the first recognisable expression of a brand, but an effective logo must do more than look good. It needs to communicate the right idea, work across formats and remain recognisable as the business grows. Mind Frame approaches logo design as part of a larger identity system, connecting the mark to the brand's positioning, audience and personality."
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
              <span className="ui-label-3">{"A logo with a job to do"}</span>
              <span className="ui-eyebrow">{"01"}</span>
            </div>
            <div className="ui-decoration-blue-66">
              <span className="ui-label-3">
                {"From exploration to a usable system"}
              </span>
              <span className="ui-eyebrow">{"02"}</span>
            </div>
            <div className="ui-decoration-coral-66">
              <span className="ui-label-3">
                {"What the engagement can include"}
              </span>
              <span className="ui-eyebrow">{"03"}</span>
            </div>
            <div className="ui-decoration-yellow-66">
              <span className="ui-label-3">{"Designed for consistency"}</span>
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
                <h3 className="ui-card-title-4">{"A logo with a job to do"}</h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "We begin by understanding the business, audience, category and competitive landscape. That context helps us identify the visual territory the brand can credibly own and the associations the logo should create."
                }
              </div>
            </div>
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="ui-label-coral">{"02"}</span>
                <h3 className="ui-card-title-4">
                  {"From exploration to a usable system"}
                </h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "We develop and refine creative directions, test them across relevant applications and prepare a practical logo suite. The goal is a mark that works on a website, social profile, presentation, packaging, signage and other real-world touchpoints."
                }
              </div>
            </div>
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="ui-label-4">{"03"}</span>
                <h3 className="ui-card-title-4">
                  {"What the engagement can include"}
                </h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                <div className="creative-logo-design-row-3">
                  <span className="creative-logo-design-label-6">
                    {"Primary and secondary logo variations"}
                  </span>
                  <span className="creative-logo-design-label-6">
                    {"Symbol and wordmark development"}
                  </span>
                  <span className="creative-logo-design-label-6">
                    {"Colour and monochrome versions"}
                  </span>
                  <span className="creative-logo-design-label-6">
                    {"Clear-space and minimum-size guidance"}
                  </span>
                  <span className="creative-logo-design-label-6">
                    {"File formats for digital and print"}
                  </span>
                  <span className="creative-logo-design-label-6">
                    {"Basic usage rules"}
                  </span>
                </div>
              </div>
            </div>
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="ui-label-teal">{"04"}</span>
                <h3 className="ui-card-title-4">
                  {"Designed for consistency"}
                </h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "A logo should not have to be reinvented every time someone creates a new asset. We provide the core files and guidance teams need to use it consistently."
                }
              </div>
            </div>
          </div>
        </div>
      </section>
      <SelectedWork category="logo-design" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"Logo Design, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"What makes a logo effective?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "An effective logo is distinctive, appropriate to the brand, legible at different sizes and flexible across digital and physical applications."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Do you redesign existing logos?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. We can assess an existing mark, identify what should be retained and develop a refreshed direction when the business or audience has changed."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Will we receive editable files?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Final file formats and source-file handover are agreed in the project scope. The deliverables are prepared for the intended digital and print uses."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/creative/services/ui-ux-design">
            <span>
              <small>{"CREATIVE"}</small>
              <strong>{"UI / UX Design"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/creative-design">
            <span>
              <small>{"CREATIVE"}</small>
              <strong>{"Creative Design"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/2d-3d-animation">
            <span>
              <small>{"CREATIVE"}</small>
              <strong>{"2D / 3D Animation"}</strong>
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
                "Have a brand that needs a clearer visual signature? Talk to our creative team about a logo design brief."
              }
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
